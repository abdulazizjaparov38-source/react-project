import './Banner.css'
import Bannerimg from "../../assets/Banner.png";
import { IoSearch } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineLocalGroceryStore } from 'react-icons/md';
import { FaBarsStaggered } from 'react-icons/fa6';
import making from '../../assets/make.png'
import imagen from '../../assets/images.png'
import shampun from '../../assets/shampo.png'
import wife from '../../assets/woman.png'




function Banner () {
    return(
        <div className='main-boss'>
<div className='header-boss'>

<h3>Dudeshape</h3>
     <div className='header-link'>
         <a href="">Home</a>
      <a href="">Products</a>
      <a href="">About Us</a>
      <a href="">Contact Us</a>
</div>
<div className='iconse'>
    <FaRegUser className='iconse' />
    <MdOutlineLocalGroceryStore className='iconse' />
    <FaBarsStaggered className='iconse' />
</div>
</div>



<div>

    
</div>


<div className='bos'>
    <div className='n'>
<h1 className='h1'>
    Get Your Best Cosmetic   
    <br /> Products Here
</h1>
<p className='p'>Lorem Ipsum is simply dummy text of the printing and
    <br /> typesetting industry. Lorem Ipsum has been the industry's <br /> standard dummy</p>


<div className='place'>
    <input className='input' type="search"   placeholder='Search'/>
    <IoSearch className='icon' />
</div>
<button className='btn'>Shop  now</button>
    </div>
    
<div className='img'>
<img className='img' src={Bannerimg} alt="" />
</div>

</div>


<div className='Air'>
    <h3>Airbmb</h3>
        <h3>Hubspot</h3>
              <h3>Google</h3>
                    <h3>Microsoft</h3>
                          <h3>Walmart</h3>
                                  <h3>Fedex</h3>
</div>
<div className='Name'>
<h2 className='Producted'>Our Porular Product</h2>
<p className='pro'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br /> Lorem Ipsum has been the industry's standard dummy</p>
<div className='div'>
    <div className='div1'>
      <img className='image2' src={imagen} alt="" />
<div className='product-div'>
    <h2 className='products'>Cosmetic products</h2>
    <p className='ipsum'>Lorem Ipsum is simply dummy text of the printing and <br /> typesetting industry. Lorem Ipsum has been the industry's <br />r standard dummy</p>
    <div className='btn-div'>
        <button className='btn2'>Buy now</button>
        <button className='btn1'>Add cart</button>
        <p>$120</p>
    </div>
</div>
    </div>
    <div>
           <img className='image1' src={making} alt="" />     
<div className='product-div'>
    <h2 className='products'>Cosmetic products</h2>
    <p className='ipsum'>Lorem Ipsum is simply dummy text of the printing and <br /> typesetting industry. Lorem Ipsum has been the industry's <br /> standard dummy</p>
    <div className='btn-div'>
        <button className='btn2'>Buy now</button>
        <button className='btn1'>Add cart</button>
        <p>$120</p>
    </div>
</div>     
    </div>
</div>
</div>
<div className='sales'>
<div className='organic'><h2>100%</h2>
<br />
<p>Organic Products</p>
</div>
<div className='organic'>
<h2>2M+</h2>
<br />
<p>Yearly Sales</p>
</div>
<div className='organic'>
<h2>1.9M+</h2>
<br />
<p>Happy Customar</p>
</div>
</div>
<div className='sham'>
    <div className='per'>
       <h2>
        The Perfect Beauty Of You
       </h2>
       <p>Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's standard dummy text <br /> ever since the 1500s, when an unknown printer took a galley of type <br /> and scrambled it to make a type specimen book.
        <br />     
       </p>
       <p>
         It has survived not only five centuries, but also the leap into electronic <br /> typesetting, remaining essentially unchanged. Lorem Ipsum is simply <br /> dummy text of the printing and typesetting industry.
       </p>
       <button className='now'>Shop now</button>
    </div>
    <div>
<img  className='img6' src={shampun} alt="" />
    </div>
</div>
<div className='sham'>
    <div>
<img  className='img7' src={wife} alt="" />
    </div>
      <div className='per'>
       <h2>
     Amazing Cosmetic
       </h2>
       <p>Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's standard dummy text <br /> ever since the 1500s, when an unknown printer took a galley of type <br /> and scrambled it to make a type specimen book.
        <br />
       </p>
<div>
    <h2>Rusmin Islam</h2>
    <p>Designer</p>
</div>
    </div>
</div>
<div className='new'>
<h2 className='to'>Subscribe to Get Our Letest News</h2>
<input className='hold' type="email"   placeholder='Enter email'/>
<button className='cribe'>Subscribe</button>
</div>
<footer className="footer">
      <div className="footer-container">
        <div className="footer-box">
          <h2 className="logo">Dudeshape</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy
          </p>
        </div>
        <div className="footer-box">
          <h3>Quick Link</h3>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>About Us</li>
          </ul>
        </div>
        <div className="footer-box">
          <h3>Contact Us</h3>
          <p>oyasimnaeem@email.com</p>
          <p>+123456789</p>
          <div className="icons">
            <span>f</span>
            <span>t</span>
            <span>i</span>
          </div>
        </div>
      </div>
    </footer>
        </div>
    )
}
export default Banner