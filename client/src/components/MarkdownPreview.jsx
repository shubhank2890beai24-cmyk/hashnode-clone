import Markdown from 'react-markdown';
import { Code } from '../pages/PostDetail';

export default function MarkdownPreview({ text }) {
  return <Markdown components={{ code: Code }}>{text}</Markdown>;
}