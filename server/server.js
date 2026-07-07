import dotenv from "dotenv";
import { Server } from "socket.io";

dotenv.config({ path: "../.env" });

const documents = {};

const conn = new Server(8001, {
  cors: {
    origin: "*",
  },
});

console.log("🚀 Server Started on Port 8001");

conn.on("connection", (socket) => {
  console.log("✅ Client Connected:", socket.id);

  socket.on("get-document", (id) => {
    try {
      console.log("📄 Requested:", id);

      if (!documents[id]) {
        documents[id] = {
          _id: id,
          data: {
            ops: [
              {
                insert: "\n",
              },
            ],
          },
        };
      }

      socket.join(id);

      console.log("📤 Sending document...");
      console.log("Sending:", JSON.stringify(documents[id].data));

      socket.emit("load-document", documents[id].data);

      socket.on("send-changes", (delta) => {
        socket.broadcast.to(id).emit("receive-changes", delta);
      });

      socket.on("save-document", (data) => {
        documents[id].data = data;
        console.log("💾 Document Saved");
      });

    } catch (err) {
      console.error("❌ SERVER ERROR:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("❌ Client Disconnected");
  });
});