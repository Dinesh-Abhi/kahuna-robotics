import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { curriculum } from './data/curriculum';
import { BookOpen, Calendar, ChevronRight, Cpu, Copy, Check, Download, FileCode, Lock } from 'lucide-react';
import Chat from './components/Chat';

const Pre = ({ children, ...props }) => {
// ... existing Pre component ...
    const [copied, setCopied] = useState(false);

    // Try to find the code text from the children
    const codeElement = React.Children.toArray(children).find(
        child => React.isValidElement(child) && child.type === 'code'
    );

    const codeText = codeElement ? String(codeElement.props.children).replace(/\n$/, '') : '';
    const className = codeElement?.props?.className || '';
    const language = className.replace('language-', '') || 'code';

    // Check if filename is provided in the class (e.g., language-cpp:main.ino)
    const hasFilename = language.includes(':');
    const displayLanguage = hasFilename ? language.split(':')[0] : language;
    const filename = hasFilename ? language.split(':')[1] : null;

    const handleCopy = (e) => {
        e.preventDefault();
        if (!codeText) return;
        navigator.clipboard.writeText(codeText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        if (!codeText || !filename) return;
        const blob = new Blob([codeText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="code-editor-container">
            <div className="code-editor-header">
                <div className="code-editor-title">
                    <FileCode size={14} />
                    <span>{displayLanguage} {filename ? `(${filename})` : ''}</span>
                </div>
                <div className="code-editor-actions">
                    {filename && (
                        <button
                            className="download-button-mini"
                            onClick={handleDownload}
                            title={`Download ${filename}`}
                        >
                            <Download size={14} />
                        </button>
                    )}
                    <button
                        className={`copy-button-mini ${copied ? 'copied' : ''}`}
                        onClick={handleCopy}
                        title="Copy to clipboard"
                    >
                        {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
                    </button>
                </div>
            </div>
            <pre {...props}>
                {children}
            </pre>
        </div>
    );
};

const CustomLink = ({ href, children, ...props }) => {
    const isVideo = href && href.endsWith('.mp4');
    const isDownloadable = href && (
        href.endsWith('.ino') ||
        href.endsWith('.apk') ||
        href.endsWith('.zip') ||
        href.endsWith('.mp4') ||
        href.endsWith('.html') ||
        href.endsWith('.docx')
    );

    const handleFileDownload = async (e) => {
        if (!isDownloadable) return;
        e.preventDefault();

        try {
            const filename = href.split('/').pop().replace(/%20/g, ' ');
            const response = await fetch(href);
            if (!response.ok) throw new Error('Network response was not ok');
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error('Download failed:', error);
            window.open(href, '_blank');
        }
    };

    if (isVideo) {
        return (
            <div className="video-container">
                <div className="video-header">
                    <span>{children}</span>
                    <button onClick={handleFileDownload} className="video-download-btn" title="Download Video">
                        <Download size={14} />
                    </button>
                </div>
                <video controls className="content-video">
                    <source src={href} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
        );
    }

    if (isDownloadable) {
        const isHtml = href.endsWith('.html');
        return (
            <div className="file-link-container">
                <a href={href} onClick={handleFileDownload} className="download-btn-link" {...props}>
                    <Download size={16} />
                    <span>{children}</span>
                </a>
                {isHtml && (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="open-btn-link" title="Open in New Tab">
                        <FileCode size={16} />
                        <span>Open</span>
                    </a>
                )}
            </div>
        );
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
            {children}
        </a>
    );
};




function App() {
    const [selectedCourse, setSelectedCourse] = useState('otto-robotics');
    const [activeTopic, setActiveTopic] = useState(null);

    // Configuration: Add 'Day 1', 'Day 2', or 'Day 3' to this array to unlock them
    // Orientation is always unlocked by default.
    const unlockedDays = ['Day 1', 'Day 2', 'Day 3'];
    // const unlockedDays = [];// Example: To unlock Day 1 and Day 2, set it to ['Day 1', 'Day 2']

    const course = curriculum[selectedCourse];
    const visibleSections = course?.sections.filter((section) => {
        const isOrientation = section.title === 'Orientation';
        return isOrientation || unlockedDays.some(day => section.title.startsWith(day));
    }) || [];

    useEffect(() => {
        // Set default topic on load
        if (course && course.sections.length > 0) {
            const firstTopic = course.sections[0].topics[0];
            setActiveTopic(firstTopic);
        }
    }, [selectedCourse]);

    const handleTopicClick = (topic, isLocked) => {
        if (isLocked) return;
        setActiveTopic(topic);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (!course) return <div>Loading...</div>;

    return (
        <>
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h1><Cpu size={24} /> Kahuna Robotics Course</h1>
                </div>

                <div className="course-selector">
                    <select
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                    >
                        <option value="otto-robotics">Learning Path</option>
                    </select>
                </div>

                <nav className="sidebar-nav">
                    {visibleSections.map((section, idx) => {
                        return (
                            <div key={idx} className="nav-section">
                                <div className="section-title">{section.title}</div>
                                <div className="section-topics">
                                    {section.topics.map((topic) => (
                                        <button
                                            key={topic.id}
                                            className={`topic-btn ${activeTopic?.id === topic.id ? 'active' : ''}`}
                                            onClick={() => handleTopicClick(topic, false)}
                                        >
                                            <ChevronRight size={16} />
                                            <span>{topic.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </nav>
            </aside>

            <main className="content-area">
                {activeTopic ? (
                    <article className="content-body">
                        <div className="markdown-content">
                            <ReactMarkdown
                                components={{
                                    pre: Pre,
                                    a: CustomLink
                                }}
                            >
                                {activeTopic.content}
                            </ReactMarkdown>
                        </div>
                    </article>
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-muted">Select a topic from the sidebar to start learning.</p>
                    </div>
                )}
            </main>
            <Chat />
        </>
    );
}

export default App;

