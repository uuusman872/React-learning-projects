import { useState } from "react";
import Modal from "./Modal";
import Button from "./Button";

const Rating = ({heading}) => {
    const stars = Array.from({length: 5}, (_, i)=> i + 1)
    const [rating, setRating] = useState(0)
    const [hover, setHover] = useState(0)
    const feedbackMessage = ['Terrible', 'Poor', 'Fair', 'Good', 'Excellent']
    const [submit, setSubmitted] = useState(false)
    const handleSubmit = () => {
        if (rating > 0){ 
            setSubmitted(true)         
        }
    }
    const closeModal = ()=> {
        setSubmitted(false)
        setRating(0)
    }
    return (
        <div className="rating-container">
            <h2>{heading}</h2>
            <div className="star">
                {stars.map((star) => (
                    <span 
                    onClick={()=> setRating(star)}
                    onMouseEnter={()=> setHover(star)}
                    onMouseLeave={()=> setHover(0)}
                    className={`star ${star <= (hover || rating) ? 'active': ''}`}>{'\u2605'}</span>
                ))}
            </div>
            {rating > 0 && <p className="feedback"> {feedbackMessage[rating - 1]} </p>}
            <Button onClick={handleSubmit} className='submit-btn' disabled={rating === 0}> Submit </Button>

            {/* <button className="submit-btn" onClick={handleSubmit} disabled={rating == 0}>
                Sumbit
            </button> */}
            <Modal isOpen={submit} onClose={closeModal} rating={rating} />
        </div>
    );
};

export default Rating;
