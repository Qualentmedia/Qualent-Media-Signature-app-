import React, { useState, useRef } from 'react';
import { initialSignatureData, SignatureData, SocialLinks } from './types';
import SignaturePreview from './components/SignaturePreview';
import InputGroup from './components/InputGroup';
import { parseContactInfoWithGemini } from './services/geminiService';
import { Wand2, Copy, Check, Download, Image as ImageIcon, Code, X } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<SignatureData>(initialSignatureData);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiModal, setShowAiModal] = useState(false);
  
  // HTML Source Modal States
  const [showSourceModal, setShowSourceModal] = useState(false);
  const [sourceHtml, setSourceHtml] = useState('');
  const [sourceCopied, setSourceCopied] = useState(false);
  
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({
      ...prev,
      socials: { ...prev.socials, [name]: value }
    }));
  };

  const handleAiParse = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    try {
      const parsedData = await parseContactInfoWithGemini(aiPrompt);
      setData(prev => ({
        ...prev,
        ...parsedData,
        socials: { ...prev.socials, ...(parsedData.socials || {}) }
      }));
      setShowAiModal(false);
      setAiPrompt('');
    } catch (error) {
      console.error("AI Parse Error:", error);
      alert("Failed to parse data with AI. Please try again.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const copyToClipboard = () => {
    const node = document.getElementById('signature-content');
    if (node) {
      // Use outerHTML to ensure wrapper styles (like font-family) are included
      const html = node.outerHTML;
      
      const blob = new Blob([html], { type: 'text/html' });
      // For plain text, we still use innerText to avoid tags
      const plainTextBlob = new Blob([node.innerText], { type: 'text/plain' });
      
      const item = new ClipboardItem({
        'text/html': blob,
        'text/plain': plainTextBlob
      });

      navigator.clipboard.write([item]).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(err => {
        console.error('Could not copy text: ', err);
        // Fallback for non-supported browsers
        navigator.clipboard.writeText(node.innerText);
      });
    }
  };

  const handleViewSource = () => {
    const node = document.getElementById('signature-content');
    if (node) {
      setSourceHtml(node.outerHTML);
      setShowSourceModal(true);
    }
  };

  const copyHtmlSource = () => {
    navigator.clipboard.writeText(sourceHtml).then(() => {
      setSourceCopied(true);
      setTimeout(() => setSourceCopied(false), 2000);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'bannerUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <ImageIcon size={20} />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">QualiSig Creator</h1>
          </div>
          <div className="flex items-center gap-4">
             <button 
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-md hover:from-purple-700 hover:to-indigo-700 transition-colors shadow-sm text-sm font-medium"
            >
              <Wand2 size={16} />
              Auto-Fill with Gemini
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <h2 className="font-semibold text-gray-700">General Information</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Full Name" name="name" value={data.name} onChange={handleInputChange} />
                  <InputGroup label="Job Title" name="title" value={data.title} onChange={handleInputChange} />
                </div>
                <InputGroup label="Company" name="company" value={data.company} onChange={handleInputChange} />
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Website" name="website" value={data.website} onChange={handleInputChange} type="url" />
                  <InputGroup label="Email" name="email" value={data.email} onChange={handleInputChange} type="email" />
                </div>
                <InputGroup label="Phone" name="phone" value={data.phone} onChange={handleInputChange} placeholder="+1 555-0123" />
                <InputGroup label="Address" name="address" value={data.address} onChange={handleInputChange} />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <h2 className="font-semibold text-gray-700">Social Media Links</h2>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <InputGroup label="LinkedIn" name="linkedin" value={data.socials.linkedin} onChange={handleSocialChange} type="url" />
                <InputGroup label="X / Twitter" name="twitter" value={data.socials.twitter} onChange={handleSocialChange} type="url" />
                <InputGroup label="YouTube" name="youtube" value={data.socials.youtube} onChange={handleSocialChange} type="url" />
                <InputGroup label="Instagram" name="instagram" value={data.socials.instagram} onChange={handleSocialChange} type="url" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <h2 className="font-semibold text-gray-700">Images</h2>
              </div>
              <div className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Profile / Logo Image</label>
                    <div className="flex gap-2">
                       <input 
                         type="text" 
                         name="logoUrl" 
                         value={data.logoUrl} 
                         onChange={handleInputChange} 
                         placeholder="Image URL..." 
                         className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                       />
                       <label className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-200">
                          <Download size={16} />
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logoUrl')} />
                       </label>
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Banner Image</label>
                     <div className="flex gap-2">
                       <input 
                         type="text" 
                         name="bannerUrl" 
                         value={data.bannerUrl} 
                         onChange={handleInputChange} 
                         placeholder="Image URL..." 
                         className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                       />
                       <label className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-200">
                          <Download size={16} />
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'bannerUrl')} />
                       </label>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
               <div className="p-4 border-b border-gray-100 bg-gray-50">
                <h2 className="font-semibold text-gray-700">Legal</h2>
              </div>
              <div className="p-6">
                <InputGroup label="Disclaimer Text" name="disclaimer" value={data.disclaimer} onChange={handleInputChange} type="textarea" />
              </div>
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-7 flex flex-col gap-6 sticky top-24">
             <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex justify-between items-center">
                <div>
                   <h3 className="font-medium text-blue-900">Live Preview</h3>
                   <p className="text-sm text-blue-700">This is how your signature will look in email clients.</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={handleViewSource}
                    className="flex items-center gap-2 px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-sm text-sm"
                  >
                    <Code size={18} />
                    HTML
                  </button>
                  <button 
                    onClick={copyToClipboard}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-md transform active:scale-95 ${copied ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {copied ? <Check size={20} /> : <Copy size={20} />}
                    {copied ? 'Copied!' : 'Copy Signature'}
                  </button>
                </div>
             </div>

             <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 bg-gray-50 flex items-center justify-center min-h-[400px]">
                <SignaturePreview data={data} />
             </div>
             
             <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
               <h4 className="font-semibold text-gray-800 mb-2">Instructions</h4>
               <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
                 <li>Click <strong>Copy Signature</strong> above.</li>
                 <li>Open your email settings (Gmail, Outlook, Apple Mail).</li>
                 <li>Paste (Ctrl+V or Cmd+V) directly into the signature editor.</li>
                 <li>For advanced users, use the <strong>HTML</strong> button to get the raw code.</li>
               </ol>
             </div>
          </div>
        </div>
      </main>

      {/* AI Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Wand2 className="text-purple-600" />
                AI Auto-Fill
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Paste your LinkedIn bio, resume header, or unstructured contact info below. Gemini will extract the details for you.
              </p>
            </div>
            <div className="p-6">
              <textarea
                className="w-full h-48 p-4 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all"
                placeholder="Example: John Doe, Senior Dev at TechCorp. Email: john@example.com. Web: techcorp.io..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
              />
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAiParse}
                disabled={isAiLoading || !aiPrompt.trim()}
                className="px-6 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isAiLoading ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Wand2 size={16} />
                    Extract Info
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HTML Source Modal */}
      {showSourceModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Code className="text-blue-600" size={20} />
                HTML Source Code
              </h2>
              <button 
                onClick={() => setShowSourceModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-0 flex-1 relative">
              <textarea
                readOnly
                className="w-full h-full p-4 font-mono text-xs text-gray-600 resize-none focus:outline-none bg-slate-50"
                value={sourceHtml}
                style={{ minHeight: '300px' }}
              />
            </div>
            <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-3">
               <button
                onClick={() => setShowSourceModal(false)}
                className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
              >
                Close
              </button>
              <button
                onClick={copyHtmlSource}
                className={`px-6 py-2 rounded-lg font-medium text-white transition-colors flex items-center gap-2 ${sourceCopied ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {sourceCopied ? <Check size={16} /> : <Copy size={16} />}
                {sourceCopied ? 'Copied!' : 'Copy HTML'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;