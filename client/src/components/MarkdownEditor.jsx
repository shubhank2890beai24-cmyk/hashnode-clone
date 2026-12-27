export default function MarkdownEditor({ value, onChange }) {
  return (
    <textarea name="content" rows="10" placeholder="Write in Markdown"
      value={value} onChange={onChange} />
  );
}