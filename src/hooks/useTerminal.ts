"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useOS, VFSNode } from "@/context/OSContext";

export interface HistoryItem {
  type: "command" | "output" | "input";
  content: string;
  path?: string;
}

export const useTerminal = () => {
  const { vfs, mkdir, touch } = useOS();
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: "output", content: "ShadyOS Kernel v5.15.0-x64-shady (build 2026.02.21)" },
    { type: "output", content: "Welcome, dev_user. Type 'help' for available commands." },
  ]);
  const [currentPath, setCurrentPath] = useState<string[]>(["projects", "shadyOS"]);
  const [input, setInput] = useState("");
  const terminalRef = useRef<HTMLDivElement>(null);

  const getPathString = useCallback(() => {
    return currentPath;
  }, [currentPath]);

  const getNodeAtPath = useCallback((path: string[]) => {
    let current: any = vfs;
    let node: VFSNode | null = null;

    if (path.length === 0) return { name: "root", type: "directory", children: vfs } as VFSNode;

    for (const segment of path) {
      if (current[segment]) {
        const nextNode: VFSNode = current[segment];
        node = nextNode;
        current = nextNode.children || {};
      } else {
        return null;
      }
    }
    return node;
  }, [vfs]);

  const executeCommand = useCallback(
    (commandString: string) => {
      const trimmed = commandString.trim();
      if (!trimmed) return;

      // Add the input to history
      setHistory((prev) => [
        ...prev,
        { type: "input", content: trimmed, path: `~/${currentPath.join("/")}` },
      ]);

      const parts = trimmed.split(" ");
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);

      let output = "";

      switch (cmd) {
        case "help":
          output = `Available commands:
  ls          List directory contents
  cd <dir>    Change directory
  mkdir <dir> Create a directory
  touch <f>   Create a file
  clear       Clear terminal history
  help        Show this help message`;
          break;

        case "ls":
          const currentNode = getNodeAtPath(currentPath);
          if (currentNode && currentNode.children) {
            output = Object.values(currentNode.children)
              .map((n) => n.name)
              .join("  ");
          }
          break;

        case "cd":
          if (!args[0] || args[0] === "~") {
            setCurrentPath([]);
          } else if (args[0] === "..") {
            setCurrentPath((prev) => prev.slice(0, -1));
          } else {
            const target = args[0].split("/");
            const newPath = [...currentPath, ...target];
            const node = getNodeAtPath(newPath);
            if (node && node.type === "directory") {
              setCurrentPath(newPath);
            } else {
              output = `cd: no such directory: ${args[0]}`;
            }
          }
          break;

        case "mkdir":
          if (!args[0]) {
            output = "mkdir: missing operand";
          } else {
            mkdir(currentPath, args[0]);
          }
          break;

        case "touch":
          if (!args[0]) {
            output = "touch: missing operand";
          } else {
            touch(currentPath, args[0]);
          }
          break;

        case "clear":
          setHistory([]);
          return;

        default:
          output = `command not found: ${cmd}`;
      }

      if (output) {
        setHistory((prev) => [...prev, { type: "output", content: output }]);
      }
    },
    [currentPath, getNodeAtPath, mkdir, touch]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  return {
    input,
    history,
    currentPath: getPathString(),
    handleInputChange,
    handleKeyDown,
    terminalRef,
    executeCommand
  };
};

export default useTerminal;
