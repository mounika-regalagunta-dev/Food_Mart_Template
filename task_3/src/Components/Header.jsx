import React from "react";
import logo from "../assets/Images/logo.png"
import search from "../assets/Icons/search.png"
import user from "../assets/Icons/user.png"
import like from "../assets/Icons/like-heart-outline-symbol.png"

class Header extends React.Component {

    render() {
        return <nav style={{height:"50px",gap:"10%",backgroundColor:"white",marginBottom:"60px",color:"black",display:"flex",padding:"0px 20px",marginTop:"20px"}}>
            <div>
                <img src={logo} alt="" />
            </div>
            <ul style={{listStyleType:"none",display:"flex",gap:"40px",fontSize:"25px",letterSpacing:"1%",fontFamily:"calibri",justifyContent:"space-between"}}>
                <li>All Categories</li>
                <li>Search more than 2000 products</li>
                <li><img src={search}  alt="" style={{height:"20px"}} /></li>
                <li>For support?</li>
                <li><img src={user} alt="" style={{height:"20px"}} /> </li>
                <li><img src={like} alt=""   style={{height:"20px"}}/></li>
                <li>Your cart</li>
            </ul>

        </nav>

    }
}

export default Header;