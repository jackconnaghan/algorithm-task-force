import React, { useState } from "react";
import { Link } from 'react-router-dom';
// import "../../styles.css";

function BubbleSortPage() {

    //For all pages, I will be doing the formatting and logic
    //of the content before worrying about css. So things may 
    //get hairy.

    return (
        <div className="extend-under-navbar">
            <div className="in-space">
                <div className="row justify-content-center align-items-center">
                    <div className="row col">
                        <div className="col text-center small-adjustment">

                        </div>
                        <div className="row">
                            <h1 className="text-center">Alien Book Club</h1>
                            <h3 className="text-center rainbow-text">A repository for the human-minded alien</h3>
                        </div>
                    </div>
                    


                </div>
            </div>

            <div>
                <div className="col home-button-layout">
                    <Link to="/search">
                        <button className="col home-buttons hover-home m-3">Find a Book</button>
                    </Link>
                    <Link to="/add">
                        <button className="col home-buttons hover-home m-3">Add a Book</button>
                    </Link>
                    <Link to="/my-lists">
                        <button className="col home-buttons hover-home m-3">Wishlists</button></Link>
                </div>
            </div>
            <div className="home-button-layout ">
                
            </div>
            <div className="home-button-layout">
                <p className="funny-home-text">We're just two freaky alien dudes with one crazy idea.</p>
                <p className="funny-home-text">We're taking over planet Earth, one book at a time.</p>
                <p className="funny-home-text">But we can't do it alone.</p>
                <p className="funny-home-text">Help us document the human race's literary "achievements".</p>
            </div>
        </div>
    )
}

export default BubbleSortPage;