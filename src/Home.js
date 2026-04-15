import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate("/about");
  };
  const goToProductList = () => {
    navigate("/products");
  };

  return (  
    <div>
      <h1>Home Page</h1>
      <ul class="nav nav-pills">
        <li class="nav-item">
          <a class="nav-link active" onClick={goToAbout} aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active" onClick={goToProductList} aria-current="page" href="#">Products</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Disabled</a>
        </li>
      </ul>
    </div>
  );
}

export default Home;