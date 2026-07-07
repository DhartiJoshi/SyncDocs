import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";
import io from "socket.io-client";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";

const TOOLBAR_OPTIONS = [
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ font: [] }],
  [{ list: "ordered" }, { list: "bullet" }],
  ["bold", "italic", "underline"],
  [{ color: [] }, { background: [] }],
  [{ script: "sub" }, { script: "super" }],
  [{ align: [] }],
  ["image", "blockquote", "code-block"],
  ["clean"],
];

export default function TextEditor() {
  const quillRef = useRef(null);
  const { id } = useParams();

  const [socket, setSocket] = useState(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    const newSocket = io("http://localhost:8001");

    newSocket.on("connect", () => {
      console.log("✅ Connected:", newSocket.id);

      setSocket(newSocket);

      const editor = quillRef.current.getEditor();

      editor.disable();
      editor.setText("Loading...");

      newSocket.emit("get-document", id);

      newSocket.once("load-document", document => {
        console.log("📥 Document Loaded:", document);

        editor.setContents(document);
        editor.enable();
      });

      newSocket.on("receive-changes", delta => {
        editor.updateContents(delta);
      });

      const timer = setInterval(() => {
        newSocket.emit("save-document", editor.getContents());
      }, 3000);

      return () => {
        clearInterval(timer);
      };
    });

    newSocket.on("connect_error", err => {
      console.error(err);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [id]);

  const changeHandler = (content, delta, source) => {
    setValue(content);

    if (!socket) return;
    if (source !== "user") return;

    socket.emit("send-changes", delta);
  };

  return (
    <ReactQuill
      ref={quillRef}
      theme="snow"
      value={value}
      onChange={changeHandler}
      modules={{ toolbar: TOOLBAR_OPTIONS }}
    />
  );
}