import { useState } from 'react';
import Head from 'next/head';
import { Mail, Briefcase, FileText, User, ChevronRight, Download, Linkedin, X, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';

// Main App component that handles navigation and renders pages
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'cvBuilder':
        return <CvBuilderPage onNavigate={setCurrentPage} />;
      case 'coverLetter':
        return <CoverLetterPage onNavigate={setCurrentPage} />;
      case 'referralGenerator':
        return <ReferralGeneratorPage onNavigate={setCurrentPage} />;
      case 'ctaPage':
        return <CtaPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <Head>
        <title>Faith Kilonzi Career Hub</title>
        <meta name="description" content="Empowering African tech talent to win globally." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

// Header Component
function Header({ onNavigate }) {
  return (
    <header className="bg-gradient-to-r from-teal-700 to-teal-500 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <div 
          className="text-xl font-bold text-white cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          Faith Kilonzi <span className="text-white">Career Hub</span>
        </div>
        <nav className="hidden md:flex space-x-6">
          <button onClick={() => onNavigate('home')} className="text-white hover:text-gray-200 transition-colors duration-200">
            Home
          </button>
          <button onClick={() => onNavigate('ctaPage')} className="text-white hover:text-gray-200 transition-colors duration-200">
            Services
          </button>
        </nav>
        <button onClick={() => onNavigate('ctaPage')} className="md:hidden p-2 rounded-md text-white hover:bg-teal-600 transition-colors">
          <User size={24} />
        </button>
      </div>
    </header>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-6 md:p-8">
      <div className="container mx-auto text-center text-sm">
        <p>&copy; 2025 Faith Kilonzi Career Hub. All rights reserved.</p>
        <div className="mt-2 text-gray-400">
          <a href="#" className="hover:text-teal-400 mx-2">Privacy Policy</a> | 
          <a href="#" className="hover:text-teal-400 mx-2">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

// Home Page Component
function HomePage({ onNavigate }) {
   // Direct download handler using Download icon
  const handleDownloadToolKit = () => {
    const link = document.createElement('a');
    link.href = '/attachmentfiles/FKCareerHub_ToolKit.pdf'; // File is in public/attachmentfiles/
    link.download = 'FKCareerHub_ToolKit.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
return (
    <div>
        {/* Hero Section with Image */}
        <div className="relative h-[400px]">
            <img
                src="pawel_unsplash.jpg"
                alt=". . ."
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <div className="text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
                        Your Gateway to Winning in the Tech Job Market
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-white max-w-2xl mx-auto font-semibold drop-shadow-lg bg-teal-700 bg-opacity-80 rounded-lg px-4 py-2">
                        Empowering African tech talent to win globally.
                    </p>
                    <p className="mt-4 text-base md:text-lg text-teal-200 max-w-xl mx-auto">
                        Join the September Career Surge! Get the tools and strategies to secure remote, hybrid, multinational, and local tech roles.
                    </p>
                </div>
            </div>
        </div>

        <div className="container mx-auto p-4 md:p-8">
            <div className="mt-12 grid gap-6 md:grid-cols-4">
                <FeatureButton 
                    title="Download Career ToolKit Templates"
                    description="Tips & templates for resumes, cover letters, referrals, LinkedIn, and building publicly."
                    icon={<Download size={24} />}
                    onClick={handleDownloadToolKit}
                />
                <FeatureButton 
                    title="ATS-Friendly CV Builder"
                    description="Craft a resume that passes the initial screening with flying colors."
                    icon={<Briefcase size={24} />}
                    onClick={() => onNavigate('cvBuilder')}
                />
                <FeatureButton
                    title="Cover Letter Generator"
                    description="Generate a professional, role-specific cover letter in minutes."
                    icon={<FileText size={24} />}
                    onClick={() => onNavigate('coverLetter')}
                />
                <FeatureButton
                    title="Internal Referral Request"
                    description="Get the perfect template to ask for an internal referral."
                    icon={<Mail size={24} />}
                    onClick={() => onNavigate('referralGenerator')}
                />
            </div>
            <div className="mt-12 text-center">
                <button 
                    onClick={() => onNavigate('ctaPage')}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
                >
                    Explore Faith’s Services
                    <ChevronRight size={20} className="ml-2" />
                </button>
            </div>
        </div>
    </div>
);
}

function FeatureButton({ title, description, icon, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 transform hover:-translate-y-1"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-teal-600 mx-auto">
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}

// Reusable generation component for CV, Cover Letter, and Referrals
function GenerationPage({ title, description, formContent, templates, getPrompt, onNavigate, formName }) {
  const [formData, setFormData] = useState({
    name: '',
    cv_text: '',
    role_title: '',
    company_name: '',
    referral_name: '',
    job_description: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [error, setError] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0].name);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    console.log("File selected:", e.target.files[0]?.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setGeneratedContent('');

    const prompt = getPrompt(selectedTemplate, formData);

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type: formName, data: formData, prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate content. Please try again.');
      }

      const data = await response.json();
      setGeneratedContent(data.content);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    const text = generatedContent;
    if (!text.trim()) {
        setError('No content to download. Please generate a file first.');
        return;
    }

    setIsDownloading(true);
    setError(null);

    try {
        const doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        doc.setFont('Verdana', 'normal');

        const textArray = text.split('\n');
        const margin = 15;
        const maxWidth = 210 - 2 * margin;
        let y = margin;
        let lineSpacing = 5;

        textArray.forEach(line => {
            if (line.trim().length > 0) {
                if (y === margin) {
                    doc.setFontSize(14);
                    doc.text(line, margin, y);
                    y += 10;
                    y += lineSpacing;
                    doc.setFontSize(8.5);
                } else {
                    doc.setFontSize(8.5);
                    const wrappedText = doc.splitTextToSize(line, maxWidth);
                    
                    if (line.toUpperCase() === line && line.includes('_')) {
                        doc.text(wrappedText, margin, y);
                        y += 5;
                    } else {
                        doc.text(wrappedText, margin, y);
                        y += lineSpacing;
                    }

                    if (y > 280) {
                        doc.addPage();
                        y = margin;
                    }
                }
            }
        });

        doc.save(`${formName.toLowerCase().replace(/ /g, '-')}.pdf`);
    } catch (err) {
        console.error('PDF generation failed:', err);
        setError('PDF generation failed. Check the console for details.');
    } finally {
        setIsDownloading(false);
    }
};

const handleDownloadDocx = () => {
    const text = generatedContent;
    if (!text.trim()) {
        setError('No content to download. Please generate a file first.');
        return;
    }
    
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${formName.toLowerCase().replace(/ /g, '-')}.docx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

  const selectedTemplateDescription = templates.find(t => t.name === selectedTemplate)?.description;

  return (
    <div className="grid md:grid-cols-3 gap-8 p-4 md:p-8">
      <div className="md:col-span-2">
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
        <p className="mt-2 text-gray-600">
          {description}
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="template" className="block text-sm font-medium text-gray-700">Select Template</label>
            <select
              id="template"
              name="template"
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
            >
              {templates.map(template => (
                <option key={template.name} value={template.name}>{template.name}</option>
              ))}
            </select>
            <p className="mt-2 text-sm text-gray-500">{selectedTemplateDescription}</p>
          </div>
          {formContent(formData, handleInputChange, handleFileChange)}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin mr-2" />
                Generating...
              </>
            ) : (
              `Generate ${formName}`
            )}
          </button>
        </form>

        {/* Output section */}
        {error && (
          <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-lg">
            <p>Error: {error}</p>
          </div>
        )}

        {generatedContent && (
          <div className="mt-12 p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-900">Your Generated {formName} is Ready!</h3>
            <textarea
              rows="15"
              readOnly
              className="mt-4 block w-full p-4 border border-gray-300 rounded-md bg-gray-50 focus:outline-none whitespace-pre-wrap"
              value={generatedContent}
            />
            <div className="mt-4 flex space-x-4">
              <button 
                onClick={handleDownloadDocx}
                className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200"
              >
                <Download size={18} className="mr-2" />
                Download DOCX
              </button>
              <button 
                onClick={handleDownloadPdf}
                disabled={isDownloading}
                className={`flex items-center px-4 py-2 text-gray-700 rounded-md transition-colors duration-200 ${
                  isDownloading ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {isDownloading ? (
                  <>
                    <Loader2 size={18} className="animate-spin mr-2" />
                    Creating PDF...
                  </>
                ) : (
                  <>
                    <Download size={18} className="mr-2" />
                    Download PDF
                  </>
                )}
              </button>
            </div>
          </div>
        )}
        
        <button 
          onClick={() => onNavigate('home')}
          className="mt-8 text-teal-600 hover:underline flex items-center"
        >
          <ChevronRight size={16} className="rotate-180 mr-2" />
          Back to Home
        </button>
      </div>

      {/* Side panel for tips */}
      <div className="bg-white p-6 rounded-xl shadow-lg md:sticky md:top-24 h-fit">
        <h3 className="text-lg font-semibold text-gray-900">Tips to Improve Your ATS Score</h3>
        <ul className="mt-4 space-y-4 text-gray-600 text-sm">
          <li className="flex items-start">
            <span className="h-2 w-2 mt-1 mr-2 bg-teal-500 rounded-full flex-shrink-0"></span>
            Use keywords from the job description naturally throughout your CV.
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 mt-1 mr-2 bg-teal-500 rounded-full flex-shrink-0"></span>
            Avoid complex formatting, tables, or columns that can confuse the ATS.
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 mt-1 mr-2 bg-teal-500 rounded-full flex-shrink-0"></span>
            Quantify your achievements with numbers and metrics.
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 mt-1 mr-2 bg-teal-500 rounded-full flex-shrink-0"></span>
            Use standard section headings like "Experience" and "Education."
          </li>
        </ul>
      </div>
    </div>
  );
}

// CV Builder Page
function CvBuilderPage({ onNavigate }) {
  const cvFormContent = (formData, handleInputChange, handleFileChange) => (
    <>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Full Name</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., Jane Doe" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="cv_text" className="block text-sm font-medium text-gray-700">Paste your current CV content</label>
        <textarea id="cv_text" name="cv_text" rows="8" value={formData.cv_text} onChange={handleInputChange} placeholder="Paste the full text of your CV/Resume here..." className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="job_description" className="block text-sm font-medium text-gray-700">Job Description</label>
        <textarea id="job_description" name="job_description" rows="8" value={formData.job_description} onChange={handleInputChange} placeholder="Paste the full job description here..." className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
    </>
  );

  const templates = [
    { name: "ATS-Friendly Optimization", description: "Rewrites your CV to be highly optimized for Applicant Tracking Systems by incorporating keywords from the job description." },
    { name: "Executive Summary Focus", description: "Generates a CV with a strong, impactful executive summary that highlights your key achievements and skills." }
  ];

  const getPrompt = (templateName, data) => {
    switch (templateName) {
      case "ATS-Friendly Optimization":
        return `You are a career expert. Take the following CV content: "${data.cv_text}" and the job description: "${data.job_description}". Rewrite the CV to be ATS-friendly and highly tailored to the job description. The candidate's name is ${data.name}. The output should be a professional, well-formatted CV document.`;
      case "Executive Summary Focus":
        return `You are a professional resume writer. Using the following CV content: "${data.cv_text}" and the job description: "${data.job_description}", rewrite the CV to be concise and impactful. Focus on creating a strong executive summary at the top and quantifying achievements throughout. The candidate's name is ${data.name}. The output should be a professional, well-formatted CV document.`;
      default:
        return `You are a career expert. Take the following CV content: "${data.cv_text}" and the job description: "${data.job_description}". Rewrite the CV to be ATS-friendly and highly tailored to the job description. The candidate's name is ${data.name}. The output should be a professional, well-formatted CV document.`;
    }
  };

  return (
    <GenerationPage
      title="ATS-Friendly CV Builder"
      description="Paste your documents and job description to generate an optimized CV that stands out to recruiters and applicant tracking systems."
      formContent={cvFormContent}
      templates={templates}
      getPrompt={getPrompt}
      onNavigate={onNavigate}
      formName="Optimized CV"
    />
  );
}

// Cover Letter Generator Page
function CoverLetterPage({ onNavigate }) {
  const clFormContent = (formData, handleInputChange) => (
    <>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Full Name</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., Jane Doe" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="role_title" className="block text-sm font-medium text-gray-700">Role Title</label>
        <input type="text" id="role_title" name="role_title" value={formData.role_title} onChange={handleInputChange} placeholder="e.g., Senior Software Engineer" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="company_name" className="block text-sm font-medium text-gray-700">Company Name</label>
        <input type="text" id="company_name" name="company_name" value={formData.company_name} onChange={handleInputChange} placeholder="e.g., Google" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="job_description" className="block text-sm font-medium text-gray-700">Job Description</label>
        <textarea id="job_description" name="job_description" rows="8" value={formData.job_description} onChange={handleInputChange} placeholder="Paste the full job description here..." className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
    </>
  );

  const templates = [
    { name: "Standard Professional", description: "Generates a classic, professional cover letter that introduces you and your qualifications." },
    { name: "Highlighting Key Skills", description: "Focuses on specific skills from your CV that directly match the job description's requirements." }
  ];

  const getPrompt = (templateName, data) => {
    // Modified prompts for a shortened, human-toned cover letter
    switch (templateName) {
      case "Standard Professional":
        return `You are a professional cover letter writer. Based on the job description: "${data.job_description}", write a short, precise, and human-toned cover letter for the role of ${data.role_title} at ${data.company_name}. Address the letter from ${data.name}. Do not use a generic salutation.`;
      case "Highlighting Key Skills":
        return `You are a professional cover letter writer. Based on the job description: "${data.job_description}", write a short, precise, and human-toned cover letter for the role of ${data.role_title} at ${data.company_name} that specifically highlights skills and experiences that match the job description. Address the letter from ${data.name}. Do not use a generic salutation.`;
      default:
        return `You are a professional cover letter writer. Based on the job description: "${data.job_description}", write a short, precise, and human-toned cover letter for the role of ${data.role_title} at ${data.company_name}. Address the letter from ${data.name}. Do not use a generic salutation.`;
    }
  };

  return (
    <GenerationPage
      title="Cover Letter Generator"
      description="Generate a professional, role-specific cover letter optimized for ATS."
      formContent={clFormContent}
      templates={templates}
      getPrompt={getPrompt}
      onNavigate={onNavigate}
      formName="Cover Letter"
    />
  );
}

// Internal Referral Request Generator Page
function ReferralGeneratorPage({ onNavigate }) {
  const referralFormContent = (formData, handleInputChange) => (
    <>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Full Name</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., Jane Doe" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="role_title" className="block text-sm font-medium text-gray-700">Role Title</label>
        <input type="text" id="role_title" name="role_title" value={formData.role_title} onChange={handleInputChange} placeholder="e.g., Senior Software Engineer" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="referral_name" className="block text-sm font-medium text-gray-700">Name of Referral Contact</label>
        <input type="text" id="referral_name" name="referral_name" value={formData.referral_name} onChange={handleInputChange} placeholder="e.g., John Smith" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="company_name" className="block text-sm font-medium text-gray-700">Company Name</label>
        <input type="text" id="company_name" name="company_name" value={formData.company_name} onChange={handleInputChange} placeholder="e.g., Google" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
      <div>
        <label htmlFor="job_description" className="block text-sm font-medium text-gray-700">Job Description</label>
        <textarea id="job_description" name="job_description" rows="8" value={formData.job_description} onChange={handleInputChange} placeholder="Paste the full job description here..." className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500" />
      </div>
    </>
  );

  const templates = [
    { name: "Cold Email & LinkedIn DM", description: "Generates templates for a cold email and a LinkedIn DM to request an internal referral." },
    { name: "Warm Email to Connection", description: "Generates a more personal email template for reaching out to a known connection for a referral." }
  ];

  const getPrompt = (templateName, data) => {
    // Modified prompts for a shortened, human-toned referral request
    switch (templateName) {
      case "Cold Email & LinkedIn DM":
        return `You are an expert career coach. Based on the job description: "${data.job_description}", generate a short, precise, and human-toned professional cold email and a separate LinkedIn DM template for ${data.name} to request an internal referral from ${data.referral_name} at ${data.company_name} for the role of ${data.role_title}.`;
      case "Warm Email to Connection":
        return `You are an expert career coach. Based on the job description: "${data.job_description}", generate a short, precise, and human-toned email template for ${data.name} to request an internal referral from a connection they already know, ${data.referral_name}, at ${data.company_name} for the role of ${data.role_title}.`;
      default:
        return `You are an expert career coach. Based on the job description: "${data.job_description}", generate a short, precise, and human-toned professional cold email and a separate LinkedIn DM template for ${data.name} to request an internal referral from ${data.referral_name} at ${data.company_name} for the role of ${data.role_title}.`;
    }
  };

  return (
    <GenerationPage
      title="Internal Referral Request Generator"
      description="Generate professional templates for cold emails and LinkedIn DMs to request a referral."
      formContent={referralFormContent}
      templates={templates}
      getPrompt={getPrompt}
      onNavigate={onNavigate}
      formName="Referral Template"
    />
  );
}
function FlipServiceCard({ title, description, details, important }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-40 cursor-pointer perspective"
      onClick={() => setFlipped(f => !f)}
      tabIndex={0}
      onKeyPress={e => { if (e.key === 'Enter') setFlipped(f => !f); }}
      aria-label={`Service card for ${title}`}
    >
      <div className={`transition-transform duration-500 w-full h-full absolute top-0 left-0 ${flipped ? 'rotate-y-180' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
        {/* Front Side */}
        <div className="absolute w-full h-full bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col justify-center items-center backface-hidden">
          <h4 className={`text-lg font-semibold ${important ? 'text-teal-700' : 'text-gray-900'}`}>{title}</h4>
          <p className="mt-2 text-sm text-gray-600 text-center">{description}</p>
          {important && (
            <span className="mt-2 px-2 py-0.5 text-xs bg-teal-100 text-teal-700 rounded-full">Recommended</span>
          )}
          <span className="mt-4 text-xs text-teal-500">Click to see more</span>
        </div>
        {/* Back Side */}
        <div className="absolute w-full h-full bg-teal-50 rounded-xl shadow-lg border border-teal-200 flex flex-col justify-center items-center rotate-y-180 backface-hidden">
          <h4 className="text-lg font-semibold text-teal-700">{title}</h4>
          <p className="mt-2 text-sm text-gray-700 text-center">{details}</p>
          <span className="mt-4 text-xs text-teal-500">Click to go back</span>
        </div>
      </div>
      <style jsx>{`
        .perspective { perspective: 1000px; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
}

// CTA Page Component
function CtaPage({ onNavigate }) {
  const [selectedService, setSelectedService] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [willingToPay, setWillingToPay] = useState(false);

  // List of services with importance order
  const services = [
    { value: 'Career Coaching', label: 'Pick My Brain', important: true },
    { value: '1:1 Consultation', label: '1:1 Consultation', important: false },
    { value: 'CV Reviews', label: 'CV Reviews', important: false },
    { value: 'Career Advisory', label: 'Career Advisory', important: false },
    { value: 'LinkedIn Revamp', label: 'LinkedIn Revamp', important: false },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Compose mailto link
    const subject = encodeURIComponent(`Booking Request: ${selectedService}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${selectedService}\nWilling to pay: ${willingToPay ? 'Yes' : 'No'}\nMessage:\n${message}`
    );
    window.open(`mailto:faithmueni6@gmail.com?subject=${subject}&body=${body}`);
  };

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 text-center">Faith Kilonzi - Career Strategist & Global Tech Coach</h2>
      <div className="mt-8 text-center">
        <img 
          src="FaithKilonzi_pp.png" 
          alt="Faith Kilonzi Headshot"
          className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
        />
        <p className="mt-4 text-xl font-medium text-gray-800">Faith Kilonzi</p>
        <p className="mt-2 text-sm text-gray-600 max-w-2xl mx-auto">
          Faith Kilonzi is a Senior Software Engineer at a Fortune 500 company with over 7 years’ experience in healthcare, airline, consultancy, banking, fintech, and edtech sectors. She is a DevOps consultant, DevSecOps practitioner, Kubernetes engineer, and technical writer, helping hundreds of African tech talents land global opportunities.
        </p>
        <p className="mt-2 text-sm text-gray-600 max-w-2xl mx-auto">
          Faith holds a Master of Science with Distinction in Big Data Technologies from the University of East London (UK) and a Bachelor of Science in Computer Science from Ashesi University (Ghana).
        </p>
      </div>

      <div className="mt-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Paid Services</h3>
       <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <FlipServiceCard
    title="Pick My Brain (Most Popular)"
    description="Deep dive into your career goals."
    details="Pick Faith's brain on navigating your career, overcoming obstacles, and planning for global opportunities."
    important={true}
  />
  <FlipServiceCard
    title="1:1 Consultation"
    description="Get tailored advice on your career path."
    details="Receive personalized guidance and actionable steps for your unique situation."
    important={false}
  />
  <FlipServiceCard
    title="CV Reviews"
    description="Get professional feedback to optimize your CV."
    details="Faith will review your CV and provide tips to make it stand out to recruiters and ATS."
    important={false}
  />
  <FlipServiceCard
    title="Career Advisory"
    description="Strategic insights for long-term career planning."
    details="Get advice on career transitions, upskilling, and positioning yourself for future success."
    important={false}
  />
  <FlipServiceCard
    title="LinkedIn Revamp"
    description="Transform your profile into a powerful tool."
    details="Faith will help you optimize your LinkedIn for visibility, networking, and job search."
    important={false}
  />
</div>
        <h4 className="text-xl font-semibold text-gray-900 mb-2">Book a Service</h4>
        <form className="space-y-4 max-w-lg mx-auto" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-gray-700">Select Service</label>
            <select
              id="service"
              name="service"
              value={selectedService}
              onChange={e => setSelectedService(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
            >
              <option value="" disabled>Select a service</option>
              {services.map(service => (
                <option key={service.value} value={service.value}>{service.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Brief Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={message}
              onChange={e => setMessage(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="willingToPay"
              checked={willingToPay}
              onChange={e => setWillingToPay(e.target.checked)}
              className="h-4 w-4 text-teal-600 border-gray-300 rounded"
            />
            <label htmlFor="willingToPay" className="ml-2 block text-sm text-gray-700">
              I am willing to pay for this service
            </label>
          </div>
          <button
            type="submit"
            className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-200"
          >
            Book Now
          </button>
        </form>
      </div>

      <div className="mt-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900">Contact Faith</h3>
        <div className="mt-4 flex flex-col md:flex-row md:items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center text-gray-700">
            <Mail size={20} className="mr-2 text-teal-600" />
            <a href="mailto:faithmueni6@gmail.com" className="hover:text-teal-600">faithmueni6@gmail.com</a>
          </div>
          <div className="flex items-center text-gray-700">
            <Linkedin size={20} className="mr-2 text-teal-600" />
            <a href="https://linkedin.com/in/faithkilonzi" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600">linkedin.com/in/faithkilonzi</a>
          </div>
          <div className="flex items-center text-gray-700">
            <X size={20} className="mr-2 text-teal-600" />
            <a href="https://x.com/faith_kilonzi" target="_blank" rel="noopener noreferrer" className="hover:text-teal-600">x.com/faith_kilonzi</a>
          </div>
        </div>
        <p className="mt-6 text-gray-600 text-center">
          Have a question or a custom request? Use the booking form above or email Faith directly.
        </p>
      </div>

      <button 
        onClick={() => onNavigate('home')}
        className="mt-8 text-teal-600 hover:underline flex items-center"
      >
        <ChevronRight size={16} className="rotate-180 mr-2" />
        Back to Home
      </button>
    </div>
  );
}


function ServiceCard({ title, description }) {
  return (
    <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
      <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      <a 
        href="#" 
        className="mt-4 inline-flex items-center text-teal-600 hover:underline text-sm font-medium"
      >
        Book Now
        <ChevronRight size={16} className="ml-1" />
      </a>
    </div>
  );
}
