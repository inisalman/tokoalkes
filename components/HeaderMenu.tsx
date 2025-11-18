import Container from "./Container";
import React from "react";

const HeaderMenu = () => {
    return (
    <header>
        <Container className="flex items-center justify-between gap-4">
            <div>Home</div>
            <div>Categories</div>
            <div>Shipping</div>
            </Container>
        </header>
    );
};

export default HeaderMenu;