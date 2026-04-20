"use client";

import "@uploadthing/react/styles.css";
import { UploadButton, UploadDropzone } from "@/utils/uploadthing";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [image, setImage] = useState<string>("");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 gap-6">
      <UploadDropzone
        className="bg-slate-800 ut-label:text-lg ut-allowed-content:ut-uploading:text-red-300"
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          if (!res || res.length === 0) return;

          const url = res[0].ufsUrl;
          setImage(url);

          console.log("Files: ", res);
          alert("Upload Completed");
        }}
        onUploadError={(error: Error) => {
          alert(`ERROR! ${error.message}`);
        }}
      />

      {image && (
        <Image
          src={image}
          alt="Uploaded image"
          width={400}
          height={300}
          className="rounded-lg"
        />
      )}
    </main>
  );
}
