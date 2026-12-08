import React from "react";
import { Link } from "react-router-dom";

function BackLink({ to, children }) {
    return (
        <Link className="contextBackLink" to={to}>
            <span aria-hidden="true">←</span>
            {children}
        </Link>
    );
}

export default BackLink;
