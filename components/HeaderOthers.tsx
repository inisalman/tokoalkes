import React from "react";
import Container from "./Container";

const HeaderOthers = () => {
    return (
        <header>
            <Container className="flex items-center justify-between">
                <div>Search Icon</div>
                <div>Cart Icon</div>
                <div>User Icon</div>
            </Container>
        </header>
    );
};

export default HeaderOthers;