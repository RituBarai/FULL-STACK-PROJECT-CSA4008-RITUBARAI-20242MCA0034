'use client';

import React, { useEffect, useRef, useState } from "react";
import {
  query,
  collection,
  orderBy,
  onSnapshot,
  addDoc,
  serverTimestamp,
  deleteDoc,
  doc,
  getDocs,
  writeBatch,
} from "firebase/firestore";
import { db } from "../../firebase-config";
import Message from "./Message";
import SendMessage from "./SendMessage";
import Preloader from "./Preloader";
import AdminMessage from "./AdminMessage"; // ✅ was missing

const messages_db = "messages"; // ✅ Firestore collection name

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const scroll = useRef();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, messages_db), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (QuerySnapshot) => {
      const fetchedMessages = [];
      QuerySnapshot.forEach((doc) => {
        fetchedMessages.push({ ...doc.data(), id: doc.id });
      });
      const sortedMessages = fetchedMessages.sort(
        (a, b) => a.createdAt - b.createdAt
      );
      setMessages(sortedMessages);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const copyLastMessage = () => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage) {
      navigator.clipboard.writeText(lastMessage.text);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        copyLastMessage();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [messages]);

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <div className="p-5 mb-16 text-[#3b3424] dark:text-[#cad3f5] flex flex-col items-center">
          <AdminMessage>
            Greetings and welcome to SayHey, a simple online chat
            application. There is no need to log in. Use the clipboard button to
            quickly copy the messages. Messages that are older than two days
            will be automatically removed. Happy Chatting🚀
          </AdminMessage>
          {messages?.map((message) => (
            <Message key={message.id} message={message} />
          ))}
        </div>
      )}
      <span ref={scroll}></span>
      <SendMessage scroll={scroll} />
    </>
  );
};

export const DeleteMessages = async () => {
  const fortyEightHoursAgo = new Date();
  fortyEightHoursAgo.setHours(fortyEightHoursAgo.getHours() - 48);

  const delmsg = query(collection(db, messages_db), orderBy("createdAt", "asc"));

  const snapshot = await getDocs(delmsg);
  const batch = writeBatch(db);

  snapshot.forEach((doc) => {
    const createdAt = doc.data().createdAt.toDate();
    if (createdAt < fortyEightHoursAgo) {
      batch.delete(doc.ref);
    }
  });

  await batch.commit();
};

export default ChatBox;
