import React, { useState } from 'react';
import { Collapse, Button, Empty, Tooltip } from 'antd';
import { CopyOutlined, CheckOutlined } from '@ant-design/icons';
import { editor as MonacoEditor } from 'monaco-editor';
import { SNIPPET_CATEGORIES, Snippet } from '../constants/snippets';
import useAppStore from '../store/store';
import '../styles/components/SnippetLibrary.css';

const { Panel } = Collapse;

interface SnippetLibraryProps {
    editorRef?: React.RefObject<MonacoEditor.IStandaloneCodeEditor | null>;
    editorType?: 'templatemark' | 'concerto' | 'json';
}

const SnippetLibrary: React.FC<SnippetLibraryProps> = ({ editorRef, editorType }) => {
    const { backgroundColor, textColor } = useAppStore((state) => ({
        backgroundColor: state.backgroundColor,
        textColor: state.textColor,
    }));

    const [insertedSnippetId, setInsertedSnippetId] = useState<string | null>(null);

    const handleInsertSnippet = (snippet: Snippet) => {
        if (!editorRef?.current) {
            console.warn('No editor reference available');
            return;
        }

        const editor = editorRef.current;
        const selection = editor.getSelection();
        const position = selection ? selection.getStartPosition() : editor.getPosition();

        if (!position) {
            console.warn('No cursor position available');
            return;
        }

        // Get the current line to determine indentation
        const model = editor.getModel();
        if (!model) return;

        const lineContent = model.getLineContent(position.lineNumber);
        const indentation = lineContent.match(/^\s*/)?.[0] || '';

        // Add indentation to each line of the snippet
        const indentedCode = snippet.code
            .split('\n')
            .map((line, index) => (index === 0 ? line : indentation + line))
            .join('\n');

        // Insert the snippet at cursor position
        editor.executeEdits('snippet-insert', [
            {
                range: {
                    startLineNumber: position.lineNumber,
                    startColumn: position.column,
                    endLineNumber: position.lineNumber,
                    endColumn: position.column,
                },
                text: indentedCode,
            },
        ]);

        // Move cursor to the end of inserted text
        const lines = indentedCode.split('\n');
        const lastLine = lines[lines.length - 1];
        const newPosition = {
            lineNumber: position.lineNumber + lines.length - 1,
            column: lines.length === 1 ? position.column + lastLine.length : lastLine.length + 1,
        };
        editor.setPosition(newPosition);
        editor.focus();

        // Show visual feedback
        setInsertedSnippetId(snippet.id);
        setTimeout(() => setInsertedSnippetId(null), 1500);
    };

    const getFilteredCategories = () => {
        if (!editorType) return SNIPPET_CATEGORIES;

        // Map editor types to snippet categories
        const categoryMap: Record<string, string> = {
            templatemark: 'TemplateMark',
            concerto: 'Concerto',
            json: 'TypeScript', // JSON editor can use TypeScript snippets for data
        };

        const relevantCategory = categoryMap[editorType];
        if (!relevantCategory) return SNIPPET_CATEGORIES;

        return SNIPPET_CATEGORIES.filter(cat => cat.name === relevantCategory);
    };

    const filteredCategories = getFilteredCategories();

    const isDark = backgroundColor === '#121212';

    return (
        <div
            className="snippet-library-container"
            style={{
                backgroundColor,
                color: textColor,
            }}
        >
            <div
                className="snippet-library-header"
                style={{
                    backgroundColor: isDark ? '#1a1a1a' : '#f5f5f5',
                    borderBottom: `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
                }}
            >
                <h3 style={{ color: textColor, margin: 0, fontSize: '14px', fontWeight: 600 }}>
                    Code Snippets
                </h3>
            </div>

            <div className="snippet-library-content">
                {filteredCategories.length === 0 ? (
                    <Empty
                        description="No snippets available"
                        style={{ marginTop: '40px' }}
                    />
                ) : (
                    <Collapse
                        defaultActiveKey={filteredCategories.map(cat => cat.name)}
                        ghost
                        style={{ backgroundColor }}
                    >
                        {filteredCategories.map((category) => (
                            <Panel
                                header={
                                    <span style={{ color: textColor, fontWeight: 500 }}>
                                        {category.icon} {category.name}
                                    </span>
                                }
                                key={category.name}
                                style={{
                                    borderBottom: `1px solid ${isDark ? '#333' : '#e0e0e0'}`,
                                }}
                            >
                                <div className="snippet-list">
                                    {category.snippets.map((snippet) => (
                                        <div
                                            key={snippet.id}
                                            className="snippet-item"
                                            style={{
                                                backgroundColor: isDark ? '#1e1e1e' : '#fafafa',
                                                borderColor: isDark ? '#333' : '#e0e0e0',
                                            }}
                                        >
                                            <div className="snippet-item-header">
                                                <div>
                                                    <div className="snippet-item-label" style={{ color: textColor }}>
                                                        {snippet.label}
                                                    </div>
                                                    <div
                                                        className="snippet-item-description"
                                                        style={{ color: isDark ? '#999' : '#666' }}
                                                    >
                                                        {snippet.description}
                                                    </div>
                                                </div>
                                                <Tooltip title={insertedSnippetId === snippet.id ? 'Inserted!' : 'Insert snippet'}>
                                                    <Button
                                                        type="primary"
                                                        size="small"
                                                        icon={insertedSnippetId === snippet.id ? <CheckOutlined /> : <CopyOutlined />}
                                                        onClick={() => handleInsertSnippet(snippet)}
                                                        style={{
                                                            backgroundColor: insertedSnippetId === snippet.id ? '#52c41a' : '#19c6c7',
                                                            borderColor: insertedSnippetId === snippet.id ? '#52c41a' : '#19c6c7',
                                                        }}
                                                    >
                                                        {insertedSnippetId === snippet.id ? 'Inserted' : 'Insert'}
                                                    </Button>
                                                </Tooltip>
                                            </div>
                                            <pre
                                                className="snippet-item-code"
                                                style={{
                                                    backgroundColor: isDark ? '#0d0d0d' : '#f0f0f0',
                                                    color: isDark ? '#d4d4d4' : '#333',
                                                    borderColor: isDark ? '#333' : '#d9d9d9',
                                                }}
                                            >
                                                <code>{snippet.code}</code>
                                            </pre>
                                        </div>
                                    ))}
                                </div>
                            </Panel>
                        ))}
                    </Collapse>
                )}
            </div>
        </div>
    );
};

export default SnippetLibrary;
