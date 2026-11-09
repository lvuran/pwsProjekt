import { Editor } from "@tinymce/tinymce-react";
import "./RichTextEditor.css";

const RichTextEditor = ({
  value = "",
  onChange,
  height = 450,
  disabled = false,
}) => {
  return (
    <div className="rich-text-editor w-100">
      <Editor
        apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
        value={value}
        disabled={disabled}
        onEditorChange={(newContent) => {
          if (onChange) {
            onChange(newContent);
          }
        }}
        init={{
          height: height,
          width: "100%",
          menubar: false,
          resize: false,

          plugins: [
            "lists",
            "link",
            "image",
            "table",
            "code",
            "wordcount",
          ],

          toolbar:
            "undo redo | blocks | " +
            "bold italic underline strikethrough | " +
            "alignleft aligncenter alignright | " +
            "bullist numlist | " +
            "link image table | " +
            "removeformat",

          toolbar_mode: "sliding",

          branding: false,

          image_title: true,
          image_description: true,

          content_style: `
            body {
              font-family: Arial, sans-serif;
              font-size: 15px;
              padding: 10px;
              overflow-wrap: break-word;
            }

            img {
              max-width: 100%;
              height: auto;
            }
          `,
        }}
      />
    </div>
  );
};

export default RichTextEditor;