"use client";
import React from "react";
import { useState } from "react";
import playfairCipher from "../lib/utils";

export default function Home() {
  const [plainText, setPlainText] = useState("");
  const [cipherText, setCipherText] = useState("");
  const [key, setKey] = useState("");

  const handleEncrypt = (e :React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCipherText(playfairCipher(key, plainText));
  }

  const clearResult = () => {
    setPlainText("");
    setCipherText("");
  }

  return (
    <div className="w-screen h-screen font-inter overflow-auto">
      <h1 className="p-3 text-4xl bg-teal-700/80  w-max mt-2 mx-5 rounded-md text-white">Cipher converter</h1>
      <div className="pb-30">
        <form onSubmit={handleEncrypt}>
        <div className="flex py-5 pt-8 gap-10 justify-around flex-wrap">
          <h2 className="px-5 text-center text-3xl">PlayFair Cipher</h2>
          <div className="flex justify-center items-center">
            <label className="px-5 text-lg font-medium">Enter Key:</label><br />
            <input type="text" className="px-5 py-2 p-2 border border-gray-300 rounded-md focus-within:outline-none" placeholder="Enter Key" onChange={(e) => setKey(e.target.value)} required />
          </div>
        </div>
        <div className="flex justify-center gap-20 md:px-20 flex-wrap lg:flex-nowrap p-5">
          <div className="w-full min-h-[300px]">
            <div className="flex justify-end h-10 my-2">
              <button onClick={() => clearResult()} className="cursor-pointer text-red-500 bg-red-100/80 p-2 rounded-md shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                </svg>
              </button>
            </div>
            <textarea
              className="p-5 shadow-md w-full h-full border bg-white border-gray-300 rounded-md resize-none focus-within:outline-none"
              placeholder="Enter text here..."
              value={plainText}
              onChange={(e) => setPlainText(e.target.value)}
            ></textarea>
            <div className="my-4 w-full flex justify-end">
              <button className="bg-teal-700/80 cursor-pointer text-white px-5 py-2 rounded-[5px] shadow-lg hover:bg-teal-700/85">
                Encrypt
              </button>
            </div>
          </div>
          <div className="w-full min-h-[300px]">
            <div className="flex justify-end h-10 my-2">
            </div>
            <div className="p-5 shadow-md w-full h-full bg-white border rounded-md border-gray-300" style={{ display: cipherText ? 'block' : 'flex', background: cipherText ? 'white' : '#E8E9EB', justifyContent: cipherText ? 'start' : 'center', alignItems: cipherText ? 'start' : 'center', whiteSpace: 'pre-wrap' }}>{cipherText ? cipherText : "Write A secret Message to encrypt"}</div>
          </div>
        </div>
      </form>
      </div>
      
    </div>
  );
}
