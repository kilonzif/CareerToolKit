// This file handles the generation of CVs, cover letters, and referral templates using the Gemini API.
import { NextResponse } from 'next/server';

// --- CV Templates ---
// These constants hold the text for the pre-defined CV options.
const STANDARD_CV = ``

const GENERAL_CV = ``


/**
 * Generates the appropriate prompt for the Gemini API based on the request type.
 * @param {string} type - The type of content to generate ('Optimized CV', 'Cover Letter', 'Referral Template').
 * @param {object} data - The input data from the user form.
 * @param {string} [cv_template_type] - Optional type of the pre-defined CV template ('standard' or 'general').
 * @returns {string} The formatted prompt string.
 */
function generatePrompt(type, data, cv_template_type) {
  let cv_text_to_use = data.cv_text;
  let hasSummary = cv_template_type === 'general';
  
  // New logic to handle dynamic templates with formatting instructions
  if (cv_template_type) {
    let objectiveOrSummaryPrompt = '';
    if (hasSummary) {
      objectiveOrSummaryPrompt = `Create a brief Professional Summary based on the original CV content and the job description.`;
    } else {
      objectiveOrSummaryPrompt = `Create a brief Objective based on the original CV content and the job description.`;
    }

    const templatePrompt = `You are a career expert. The candidate's name is ${data.name}. The job description is: "${data.job_description}". The candidate's original CV content is: "${data.cv_text}".

    Using the original CV content, rewrite it to be tailored to the job description, following these strict formatting rules:
    - Set the font to 'Verdana' for all text.
    - Set the candidate's name to font size 14.
    - Set the address and contact information to font size 8.5.
    - All title headings (e.g., EDUCATION, WORK EXPERIENCE, SKILLS) should be in uppercase and font size 8.5.
    - All other body text should be a legible size, such as 8.5.
    - ${objectiveOrSummaryPrompt}
    - Keep Education relevant courses to a minimum.
    - Include Achievements and Awards only if applicable.
    - List Work Experience in reverse chronological order.
    - Keep Co-curricular activities brief but interesting.
    - For References, state "Available upon request."

    Output the final, formatted CV document, maintaining the structure of a professional CV but using the candidate's specific details.`;
    
    return templatePrompt;
  }

  // Existing logic for other types if no specific template is requested
  switch (type) {
    case 'Optimized CV':
      return `You are a career expert. Take the following CV content: "${cv_text_to_use}" and the job description: "${data.job_description}". Rewrite the CV to be ATS-friendly and highly tailored to the job description. The candidate's name is ${data.name}. The output should be a professional, well-formatted CV document.`;
    case 'Cover Letter':
      return `You are a professional cover letter writer. Using the following CV content: "${cv_text_to_use}" and the job description: "${data.job_description}", write a compelling and professional cover letter. Address the letter from ${data.name}. Do not use a generic salutation.`;
    case 'Referral Template':
      return `You are an expert career coach. Based on the job description: "${data.job_description}", generate a professional cold email and a separate LinkedIn DM template for ${data.name} to request an internal referral from someone at the company.`;
    default:
      return "Please provide a valid request.";
  }
}

/**
 * The main API handler function.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { type, data, cv_template_type } = req.body;
  
  if (!type || !data) {
    return res.status(400).json({ message: 'Missing required fields: type or data' });
  }

  // Pass the new cv_template_type to the prompt generation function
  const prompt = generatePrompt(type, data, cv_template_type);

  if (prompt === "Please provide a valid request.") {
    return res.status(400).json({ message: prompt });
  }

  // Get the API key from environment variables
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing Gemini API Key.');
    return res.status(500).json({ message: 'Server configuration error: Gemini API Key not found.' });
  }

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

  let chatHistory = [];
  chatHistory.push({ role: "user", parts: [{ text: prompt }] });
  const payload = { contents: chatHistory };
  
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error:', errorData);
      throw new Error('Failed to generate content with Gemini API. Please try again.');
    }

    const result = await response.json();
    const generatedContent = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedContent) {
      throw new Error('Gemini API returned an empty or invalid response.');
    }

    return res.status(200).json({ content: generatedContent.trim() });

  } catch (error) {
    console.error('API call error:', error.message);
    return res.status(500).json({ message: error.message });
  }
}
