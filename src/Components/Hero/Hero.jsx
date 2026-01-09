import "./Hero.css"
import React from "react";
import Card from "../Card/Card";
import bmw from "../../assets/bmw.jpg"
import lamborghini from "../../assets/lamborghini.jpg"
import rangeRover from "../../assets/rangeRover.jpg"


function Hero(){
    return (
        <div className="hero">
            <Card name="BMW" price="Rs 1.9cr" imageUrl={bmw} />
            <Card name="Lamborghini" price="Rs 2.9cr" imageUrl={lamborghini} />
            <Card name="Range Rover" price="Rs 3.9cr" imageUrl={rangeRover} />
        </div>
    );
}

export default Hero;