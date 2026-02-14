import { createContext, useContext, useState, ReactNode, RefObject } from "react";
import { editor as MonacoEditor } from "monaco-editor";

export interface MarkdownEditorCommands {
  toggleBold: () => void;
  toggleItalic: () => void;
  insertLink: () => void;
  toggleHeading1: () => void;
  toggleHeading2: () => void;
  toggleHeading3: () => void;
  toggleUnorderedList: () => void;
  toggleOrderedList: () => void;
  insertImage: () => void;
}

interface MarkdownEditorContextType {
  commands: MarkdownEditorCommands | undefined;
  setCommands: (commands: MarkdownEditorCommands | undefined) => void;
  editorRef: RefObject<MonacoEditor.IStandaloneCodeEditor | null> | null;
  setEditorRef: (ref: RefObject<MonacoEditor.IStandaloneCodeEditor | null> | null) => void;
}

const MarkdownEditorContext = createContext<MarkdownEditorContextType | undefined>(
  undefined
);

export const MarkdownEditorProvider = ({ children }: { children: ReactNode }) => {
  const [commands, setCommands] = useState<MarkdownEditorCommands | undefined>(
    undefined
  );
  const [editorRef, setEditorRef] = useState<RefObject<MonacoEditor.IStandaloneCodeEditor | null> | null>(null);

  return (
    <MarkdownEditorContext.Provider value={{ commands, setCommands, editorRef, setEditorRef }}>
      {children}
    </MarkdownEditorContext.Provider>
  );
};

export const useMarkdownEditorContext = () => {
  const context = useContext(MarkdownEditorContext);
  if (context === undefined) {
    throw new Error(
      "useMarkdownEditorContext must be used within a MarkdownEditorProvider"
    );
  }
  return context;
};

