import React from "react";
// import Image from "next/image";
import {
  Search,
  Plus,
  Filter,
  Users,
  FolderKanban,
  FileText,
} from "lucide-react";

export default function Card({ type, title, count }) {
  return (
    <div className="d-flex pt-1 align-items-center justify-content-evenly event-card">
      <div className="logo">
        {type === "project" ? (
          <div
            style={{
              backgroundColor: "rgba(255, 255, 224, 0.63)",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <FolderKanban size={35} color="orange" />
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "rgba(203, 195, 227, 0.62)",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <Users size={35} color="purple" />
          </div>
        )}
      </div>
      <div className="p-2 justify-content-center align-items-center event-card-text">
        <p className="title text-gray mb-0"> {title}</p>
        <p className="text-secondary count">{count}</p>
      </div>
    </div>
  );
}
