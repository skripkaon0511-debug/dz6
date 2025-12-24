import { useState } from "react";
import { useEffect } from "react";

const NoteTaker = () => {
    const [note, setNote] = useState(() => {
        return localStorage.getItem('savedNote') || '';
        });
    // Второй вариант для загрузки сохраненной заметки
    // useEffect(() => {
    // const savedNote = localStorage.getItem('savedNote');
    //  if (savedNote) {
    //     setNote(savedNote);}
    //}, []);

    useEffect(() => {
    localStorage.setItem('savedNote', note);    
    }, [note]);

return (
    <div className="main">
        <h1>Мои заметки</h1>
        <textarea value={note} onChange={(e) => setNote(e.target.value)}/>
    </div>
    );
};

export default NoteTaker;