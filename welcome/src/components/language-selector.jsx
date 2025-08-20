import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const language = [ 
    {code:"en", name:"English"},
    {code:"fr", name:"French"},
    {code:"hi", name:"Hindi"},
    {code:"ar", name:"Arabic"},
];

const LanguageSelector = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    }

    useEffect(() => {
        console.log(i18n.dir());
        document.body.dir = i18n.dir();
    }, [i18n.language]);
    
    return (
        <div className="btn-container">
            {language.map((lng) => (
                <button 
                    key={lng.code}
                    className={lng.code === i18n.language ? "selected" : ""} 
                    onClick={() => changeLanguage(lng.code)}
                >
                    {lng.name}
                </button>
            ))}
        </div>
    );
};

export default LanguageSelector;