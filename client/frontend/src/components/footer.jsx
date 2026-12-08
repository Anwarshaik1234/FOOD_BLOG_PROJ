import React from 'react';
import './styles/footer.css';

function Footer() {
    return (
        <footer className="svaadishtFooter">
            <div className="footerContainer">
                <p className="footerLogo">Svaadisht</p>

                <p className="footerTagline">
                    Discover the stories, traditions and flavors behind food.
                </p>

                <div className="footerDivider"></div>

                <small className="footerCopyright">
                    &copy; Copyright by <b>Tech Mavericks</b>. All rights reserved.
                </small>
            </div>
        </footer>
    );
}

export default Footer;
