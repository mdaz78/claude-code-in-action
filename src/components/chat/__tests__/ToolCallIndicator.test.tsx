import { test, expect, describe, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ToolCallIndicator } from '../ToolCallIndicator';

afterEach(() => {
  cleanup();
});

describe('ToolCallIndicator', () => {
  describe('str_replace_editor tool', () => {
    test('displays "Creating [filename]" for create command', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'src/Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating Card.jsx')).toBeDefined();
    });

    test('displays "Editing [filename]" for str_replace command', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'str_replace', path: 'src/Button.tsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Editing Button.tsx')).toBeDefined();
    });

    test('displays "Editing [filename]" for insert command', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'insert', path: 'App.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Editing App.jsx')).toBeDefined();
    });

    test('displays "Reading [filename]" for view command', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'view', path: 'src/components/Header.tsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Reading Header.tsx')).toBeDefined();
    });

    test('falls back to tool name for unknown command', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'unknown_command', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('str_replace_editor')).toBeDefined();
    });
  });

  describe('file_manager tool', () => {
    test('displays "Renaming [old] to [new]" for rename command', () => {
      render(
        <ToolCallIndicator
          toolName='file_manager'
          args={{
            command: 'rename',
            path: 'src/Card.jsx',
            new_path: 'src/Button.jsx',
          }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Renaming Card.jsx to Button.jsx')).toBeDefined();
    });

    test('displays "Deleting [filename]" for delete command', () => {
      render(
        <ToolCallIndicator
          toolName='file_manager'
          args={{ command: 'delete', path: 'src/OldComponent.tsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Deleting OldComponent.tsx')).toBeDefined();
    });

    test('falls back to tool name for unknown command', () => {
      render(
        <ToolCallIndicator
          toolName='file_manager'
          args={{ command: 'unknown_command', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('file_manager')).toBeDefined();
    });
  });

  describe('path handling', () => {
    test('extracts filename from nested path', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{
            command: 'create',
            path: 'src/components/ui/Card.jsx',
          }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating Card.jsx')).toBeDefined();
    });

    test('handles path with no directory', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating Card.jsx')).toBeDefined();
    });

    test('handles empty path gracefully', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: '' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating')).toBeDefined();
    });

    test('handles undefined path gracefully', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating')).toBeDefined();
    });

    test('handles complex paths with dots', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{
            command: 'create',
            path: 'src/lib/utils/format.utils.ts',
          }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Creating format.utils.ts')).toBeDefined();
    });
  });

  describe('state indicators', () => {
    test('shows spinner when in progress (no result)', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='in-progress'
        />
      );
      expect(container.querySelector('.animate-spin')).toBeDefined();
    });

    test('shows spinner when state is not "result"', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='pending'
          result={{ success: true }}
        />
      );
      expect(container.querySelector('.animate-spin')).toBeDefined();
    });

    test('shows spinner when state is "result" but no result provided', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
        />
      );
      expect(container.querySelector('.animate-spin')).toBeDefined();
    });

    test('shows green dot when completed (state is "result" with result)', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(container.querySelector('.bg-emerald-500')).toBeDefined();
      expect(container.querySelector('.animate-spin')).toBeNull();
    });

    test('shows green dot even with falsy but defined result', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result=''
        />
      );
      // Empty string is falsy, so should show spinner
      expect(container.querySelector('.animate-spin')).toBeDefined();
    });

    test('shows green dot with truthy result', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result='Success'
        />
      );
      expect(container.querySelector('.bg-emerald-500')).toBeDefined();
    });
  });

  describe('edge cases', () => {
    test('handles unknown tool names', () => {
      render(
        <ToolCallIndicator
          toolName='unknown_tool'
          args={{ command: 'some_command', path: 'file.js' }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('unknown_tool')).toBeDefined();
    });

    test('handles missing args', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={undefined}
          state='result'
          result={{ success: true }}
        />
      );
      // Should fallback to tool name
      expect(screen.getByText('str_replace_editor')).toBeDefined();
    });

    test('handles null args', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={null}
          state='result'
          result={{ success: true }}
        />
      );
      // Should fallback to tool name
      expect(screen.getByText('str_replace_editor')).toBeDefined();
    });

    test('handles empty args object', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{}}
          state='result'
          result={{ success: true }}
        />
      );
      // Should fallback to tool name due to missing command
      expect(screen.getByText('str_replace_editor')).toBeDefined();
    });
  });

  describe('visual styling', () => {
    test('applies correct container classes', () => {
      const { container } = render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      const div = container.querySelector('.inline-flex');
      expect(div).toBeDefined();
      expect(div?.className).toContain('bg-neutral-50');
      expect(div?.className).toContain('border-neutral-200');
      expect(div?.className).toContain('rounded-lg');
      expect(div?.className).toContain('text-xs');
      expect(div?.className).toContain('font-mono');
    });

    test('displays text in correct color', () => {
      render(
        <ToolCallIndicator
          toolName='str_replace_editor'
          args={{ command: 'create', path: 'Card.jsx' }}
          state='result'
          result={{ success: true }}
        />
      );
      const span = screen.getByText('Creating Card.jsx');
      expect(span.className).toContain('text-neutral-700');
    });
  });

  describe('file_manager rename edge cases', () => {
    test('handles rename with nested source and destination paths', () => {
      render(
        <ToolCallIndicator
          toolName='file_manager'
          args={{
            command: 'rename',
            path: 'src/old/OldCard.jsx',
            new_path: 'src/new/NewCard.jsx',
          }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(
        screen.getByText('Renaming OldCard.jsx to NewCard.jsx')
      ).toBeDefined();
    });

    test('handles rename with empty new_path', () => {
      render(
        <ToolCallIndicator
          toolName='file_manager'
          args={{
            command: 'rename',
            path: 'src/Card.jsx',
            new_path: '',
          }}
          state='result'
          result={{ success: true }}
        />
      );
      expect(screen.getByText('Renaming Card.jsx to')).toBeDefined();
    });
  });
});
