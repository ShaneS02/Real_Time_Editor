import { useRef, useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { setDoc, doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase-config";
import "../App.css";
import { throttle } from "lodash";

export const TextEditor = () => {

    const quillRef = useRef([]);
    const documentRef = doc(db, "documents", "simple-doc");
    const isLocalChange = useRef(false);

    const [isEditing, setIsEditing] = useState(false);
    const editTimer = 3000;

    //throttle prevents unecessary calls to the database
    //the saveChanges function will be called once every second
    const saveChanges = throttle(() => {
        if (quillRef.current && isLocalChange.current) {
            const content = quillRef.current.getEditor().getContents();

            console.log("Saving changes to database" + content);
            setDoc(documentRef, { content: content.ops }, { merge: true })
                .then(() => console.log("saved succeful"))
                .catch(console.error)
            isLocalChange.current = false;
        }
    }, 1000)

    useEffect(() => {
        if (quillRef.current) {
            // load initial database content from firestore db
            getDoc(documentRef).then((docSnap) => {
                if (docSnap.exists()) {
                    //get data from database defined under the content field from setDoc
                    const content = docSnap.data().content;
                    if (content) {
                        quillRef.current.getEditor().setContents(content);
                    }
                    else {
                        console.log("No saved document found. Initial Editor is currently empty")
                    }
                }
            }).catch(console.error);

            //listen for firestore updates (update locally)
            const unsubscribe = onSnapshot(documentRef, (snapshot) => {
                if (snapshot.exists()) {
                    const newContent = snapshot.data().content;

                    if (!isEditing) {
                        const editor = quillRef.current.getEditor();
                        const currentCursorPosition = editor.getSelection()?.index || 0;

                        //silent mode avoids triggering the text change
                        editor.setContents(newContent, "silent");
                        editor.setSelection(currentCursorPosition);
                    }

                }
            });

            //listen and save local changes to database
            const editor = quillRef.current.getEditor();
            editor.on("text-change", (delta, oldDealta, source) => {
                if (source === "user") {
                    setIsEditing(true);
                    isLocalChange.current = true;
                    saveChanges();

                    setTimeout(() => setIsEditing(false), editTimer);
                }

            })

            //clean up to avoid memory leaks
            return () => {
                unsubscribe();
                editor.off("text-change");
            }

        }

    }, []);

    return <div className="real-time-editor">
        <ReactQuill ref={quillRef} />
    </div>;
}