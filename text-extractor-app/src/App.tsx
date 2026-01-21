import './App.css'
import TextExtractor from './components/TextExtractor'

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <div className="header-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="header-content">
          <h1 className="app-title">Text Extractor</h1>
          <p className="app-subtitle">Extract text from images using OCR technology</p>
        </div>
      </div>
      
      <div className="app-content">
        <TextExtractor />
      </div>
      
      {/* <div className="app-footer">
        <p>Powered by Tesseract.js OCR Engine</p>
      </div> */}
    </div>
  )
}

export default App
