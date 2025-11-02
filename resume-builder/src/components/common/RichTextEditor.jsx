import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const modules = {
  toolbar: [
    ['bold', 'italic', 'underline'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'align': [] }],
    ['clean']
  ]
};

const formats = [
  'bold', 'italic', 'underline',
  'list', 'bullet',
  'align'
];

export default function RichTextEditor({ value, onChange, placeholder }) {
  return (
    <div className="rich-editor-wrapper">
      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="bg-white dark:bg-gray-800 rounded-lg"
      />
      <style jsx>{`
        .rich-editor-wrapper :global(.ql-container) {
          min-height: 120px;
          font-family: inherit;
        }
        .rich-editor-wrapper :global(.ql-editor) {
          font-size: 14px;
          line-height: 1.6;
        }
        .rich-editor-wrapper :global(.ql-toolbar) {
          border-top-left-radius: 0.5rem;
          border-top-right-radius: 0.5rem;
          background: #f8fafc;
        }
        :global(.dark) .rich-editor-wrapper :global(.ql-toolbar) {
          background: #1e293b;
          border-color: #334155;
        }
        :global(.dark) .rich-editor-wrapper :global(.ql-container) {
          border-color: #334155;
        }
        :global(.dark) .rich-editor-wrapper :global(.ql-editor) {
          color: #e2e8f0;
        }
        :global(.dark) .rich-editor-wrapper :global(.ql-stroke) {
          stroke: #94a3b8;
        }
        :global(.dark) .rich-editor-wrapper :global(.ql-fill) {
          fill: #94a3b8;
        }
      `}</style>
    </div>
  );
}