// Editable placeholder: click and type in the browser, or replace in code.
export default function Ph({ children, as: Tag = 'span' }) {
  return <Tag className="ph" contentEditable suppressContentEditableWarning spellCheck={false}>{children}</Tag>;
}
