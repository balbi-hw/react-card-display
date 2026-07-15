import React from "react";
import './Card.css'

const Card = ({key,  title, description, imageUrl, buttonText, onButtonClick}) => {
    return (
        <div className="card">
            {imageUrl && <img src={imageUrl} alt={title} className="card-image" />}
            <div className="card-content">
                <h2 className="carde-title">{title}</h2>
                <p className="card-description">{description}</p>
                {buttonText && (
                    <button className="card-button" onClick={onButtonClick}>
                        {buttonText}
                        </button>
                )}
            </div>            
        </div>
    )
}

export default Card;