import { useEffect, useRef, useState } from 'react';
import { FaDownload, FaTimes, FaPrint, FaEye, FaFilePdf, FaCalendarAlt, FaFileAlt } from 'react-icons/fa';
import './ResumeModal.css';
import resumePdf from "../../assets/pdf/Resume_Anmol_jauhar.pdf";


const ResumeModal = ({ isOpen, onClose }) => {
  const modalRef = useRef();
  const [isPrinting, setIsPrinting] = useState(false);
  
  // Use Google Drive link or local PDF
  const resumeUrl = resumePdf
  const directDownloadUrl = resumePdf

  // Close modal on ESC key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Prevent layout shift
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
      document.body.style.paddingRight = '0';
    };
  }, [isOpen, onClose]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleDownload = () => {
    // Create a temporary link for download
    const link = document.createElement('a');
    link.href = directDownloadUrl;
    link.download = 'Anmol_Jauhar_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    setIsPrinting(true);
    
    // Open resume in new tab for printing
    const printWindow = window.open(resumeUrl, '_blank');
    
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print();
        setIsPrinting(false);
      };
    } else {
      // Fallback to current window if popup blocked
      window.open(resumeUrl, '_blank');
      setIsPrinting(false);
    }
  };

  const handleViewExternal = () => {
    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay">
      <div className="resume-modal-container" ref={modalRef}>
        <div className="resume-modal-header">
          <div className="header-content">
            <div className="header-icon">
              <FaFilePdf />
            </div>
            <div className="header-text">
              <h2>My Resume</h2>
              <p>Preview and download my professional resume</p>
            </div>
          </div>
          <button 
            className="close-modal-btn" 
            onClick={onClose}
            aria-label="Close resume modal"
          >
            <FaTimes />
          </button>
        </div>

        <div className="resume-modal-content">
          <div className="resume-actions-container">
            <h3>Quick Actions</h3>
            <div className="resume-actions">
              <button 
                className="action-btn download-btn" 
                onClick={handleDownload}
                disabled={isPrinting}
              >
                <FaDownload /> Download PDF
              </button>
              
              <button 
                className="action-btn print-btn" 
                onClick={handlePrint}
                disabled={isPrinting}
              >
                <FaPrint /> {isPrinting ? 'Opening...' : 'Print Resume'}
              </button>
              
              <button 
                className="action-btn view-external-btn" 
                onClick={handleViewExternal}
              >
                <FaEye /> Open in New Tab
              </button>
            </div>
          </div>

          <div className="resume-preview-section">
            <div className="section-header">
              <h3>Preview</h3>
              <div className="resume-info">
                <div className="info-item">
                  <FaFileAlt />
                  <span>Anmol_Jauhar_Resume.pdf</span>
                </div>
                <div className="info-item">
                  <FaCalendarAlt />
                  <span>Updated: Jan 2024</span>
                </div>
              </div>
            </div>
            
            <div className="resume-preview">
              <div className="preview-placeholder">
                <div className="placeholder-icon">
                  <FaFilePdf />
                </div>
                <h4>Resume Preview</h4>
                <p>Click "Open in New Tab" to view the complete resume</p>
                <button 
                  className="btn view-external-btn" 
                  onClick={handleViewExternal}
                >
                  <FaEye /> View Full Resume
                </button>
              </div>
              
              {/* Alternative: You can use an iframe if you host the PDF on your server */}
              {/* <iframe
                src={resumeUrl}
                title="Resume Preview"
                className="resume-iframe"
                loading="lazy"
              /> */}
            </div>
          </div>
        </div>

        <div className="resume-modal-footer">
          <div className="footer-tip">
            <div className="tip-icon">💡</div>
            <div className="tip-content">
              <strong>Tip:</strong> For best results, download the PDF and open in Adobe Reader
            </div>
          </div>
          <button 
            className="btn close-full-btn" 
            onClick={onClose}
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;