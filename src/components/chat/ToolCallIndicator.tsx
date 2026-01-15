import { Loader2 } from 'lucide-react';

interface ToolCallIndicatorProps {
  toolName: string;
  args: any;
  state: string;
  result?: any;
}

/**
 * Helper function to extract filename from a file path
 * @example getFilename('src/components/Card.jsx') => 'Card.jsx'
 */
function getFilename(path: string): string {
  if (!path) return '';
  const parts = path.split('/');
  return parts[parts.length - 1] || path;
}

/**
 * Generate a user-friendly message from tool call data
 */
function getToolMessage(toolName: string, args: any): string {
  if (toolName === 'str_replace_editor') {
    const command = args?.command;
    const path = args?.path || '';
    const filename = getFilename(path);

    switch (command) {
      case 'create':
        return `Creating ${filename}`;
      case 'str_replace':
        return `Editing ${filename}`;
      case 'insert':
        return `Editing ${filename}`;
      case 'view':
        return `Reading ${filename}`;
      default:
        return toolName; // Fallback
    }
  }

  if (toolName === 'file_manager') {
    const command = args?.command;
    const path = args?.path || '';
    const newPath = args?.new_path || '';
    const filename = getFilename(path);
    const newFilename = getFilename(newPath);

    switch (command) {
      case 'rename':
        return `Renaming ${filename} to ${newFilename}`;
      case 'delete':
        return `Deleting ${filename}`;
      default:
        return toolName; // Fallback
    }
  }

  return toolName; // Fallback for unknown tools
}

/**
 * Displays a user-friendly indicator for AI tool invocations
 * Shows what action is being performed (e.g., "Creating Card.jsx")
 * instead of the raw tool name (e.g., "str_replace_editor")
 */
export function ToolCallIndicator({
  toolName,
  args,
  state,
  result,
}: ToolCallIndicatorProps) {
  const message = getToolMessage(toolName, args);
  const isComplete = state === 'result' && result;

  return (
    <div className='inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200'>
      {isComplete ? (
        <>
          <div className='w-2 h-2 rounded-full bg-emerald-500'></div>
          <span className='text-neutral-700'>{message}</span>
        </>
      ) : (
        <>
          <Loader2 className='w-3 h-3 animate-spin text-blue-600' />
          <span className='text-neutral-700'>{message}</span>
        </>
      )}
    </div>
  );
}
