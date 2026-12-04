/*
Pulled from FlexPath Midterm Project
*/

import React, { useState, useEffect } from "react";
import { Link, Route, Routes, Router, NavLink } from "react-router-dom";
import Home from "../pages/Home";
import { useLocation } from "react-router-dom";

export default function NavBar() {

    const [menu, toggleMenu] = useState(false);
    // const { isLoggedIn } = useAuth();

    // const location = useLocation();

    // function setMenuVisibility() {
    //     toggleMenu(!menu);
    // }

    // // function setMenuVisibilityOnComponentChange() {
    // //     toggleMenu(false);
    // // }
    // useEffect(() => {
    //     toggleMenu(false);
    //     //dependency is the pathnam in the location OBJECT BROOOOO
    // }, [location.pathname]);

    // useEffect(() =>
    //     setMenuVisibilityOnComponentChange()
    // , []);

    return (
        <div>
            NavBar Goes Here! Later
        </div>
    )
}