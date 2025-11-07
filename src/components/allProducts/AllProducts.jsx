// import searchIcon from "../../assets/images/search.png";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Slider,
//   Checkbox,
//   FormControlLabel,
//   Drawer,
//   IconButton,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import FilterListIcon from "@mui/icons-material/FilterList";
// import CloseIcon from "@mui/icons-material/Close";
// import axios from "axios";
// import product from "../../assets/images/product.jpg";
// import { toast } from "react-toastify";
// import { useState, useEffect, useRef, useLayoutEffect } from "react";
// import ProductListing from "./ProductListing.jsx";
// import Footer from "../footer/Footer.jsx";

// const AllProducts = () => {
//   const [products, setProducts] = useState([]);
//   const [sortOption, setSortOption] = useState("discountedPrice:asc");
//   const [filters, setFilters] = useState({ categories: [], languages: [] });
//   const [selectedProducts, setSelectedProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [priceRange, setPriceRange] = useState([10, 100]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [selectedLanguages, setSelectedLanguages] = useState([]);
//   const [drawerOpen, setDrawerOpen] = useState(false);

//   const selectRef = useRef(null);

//   useEffect(() => {
//     getAllFiltersData();
//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     fetchProducts();
//   }, [
//     search,
//     sortOption,
//     selectedProducts,
//     selectedLanguages,
//     priceRange,
//     page,
//   ]);

//   const getAllFiltersData = async () => {
//     try {
//       const res = await axios.get(
//         `${import.meta.env.VITE_API_URL}/categories/getAllFilters`
//       );
//       if (res.data.success && res.data.data.length > 0) {
//         const { categories, languages } = res.data.data;
//         console.log(res.data.data)
//         setFilters({ categories, languages });
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const handleProductCheck = (productId) => {
//     setSelectedProducts((prev) =>
//       prev.includes(productId)
//         ? prev.filter((id) => id !== productId)
//         : [...prev, productId]
//     );
//     setPage(1);
//   };

//   const handleLanguageCheck = (languageId) => {
//     setSelectedLanguages((prev) =>
//       prev.includes(languageId)
//         ? prev.filter((id) => id !== languageId)
//         : [...prev, languageId]
//     );
//     setPage(1);
//   };

//   const fetchProducts = async () => {
//     try {
//       const query = {
//         page,
//         limit: 9,
//         search,
//         sort: sortOption,
//         minPrice: priceRange[0],
//         maxPrice: priceRange[1],
//       };

//       if (selectedProducts.length)
//         query.selectedProducts = selectedProducts.join(",");

//       if (selectedLanguages.length)
//         query.selectedLanguages = selectedLanguages.join(",");

//       const res = await axios.get(
//         `${import.meta.env.VITE_API_URL}/products/getProducts`,
//         { params: query }
//       );

//       if (res.data.success) {
//         setProducts(res.data.data);
//         setTotalPages(res.data.totalPages);
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//     setPage(1);
//   };

//   const handleSortChange = (e) => {
//     setSortOption(e.target.value);
//     setPage(1);
//   };

//   const handlePriceChange = (e, newValue) => {
//     setPriceRange(newValue);
//     setPage(1);
//   };

//   const handlePageClick = (p) => setPage(p);

//   useLayoutEffect(() => {
//     if (selectRef.current) {
//       const temp = document.createElement("span");
//       temp.style.visibility = "hidden";
//       temp.style.whiteSpace = "nowrap";
//       temp.style.font = window.getComputedStyle(selectRef.current).font;
//       temp.innerText =
//         selectRef.current.options[selectRef.current.selectedIndex].text;
//       document.body.appendChild(temp);
//       const width = temp.offsetWidth + 40;
//       selectRef.current.style.width = `${width}px`;
//       document.body.removeChild(temp);
//     }
//   }, [sortOption]);

//   const toggleDrawer = (open) => (event) => {
//     if (
//       event.type === "keydown" &&
//       (event.key === "Tab" || event.key === "Shift")
//     ) {
//       return;
//     }
//     setDrawerOpen(open);
//   };

//   const FilterSidebar = (
//     <div className="w-[75vw] lg:w-full  flex flex-col gap-8 pt-6 pb-10 px-4 text-[#161616] font-[Poppins] bg-white h-full overflow-y-auto">
//       <div className="flex justify-between items-center mb-4 lg:hidden">
//         <h3 className="text-[#018D43] font-belfast text-lg">Filters</h3>
//         <IconButton onClick={toggleDrawer(false)}>
//           <CloseIcon />
//         </IconButton>
//       </div>

//       <div className="hidden lg:block">
//         <h3 className="text-[#018D43] font-belfast font-medium text-base mb-1 flex items-center">
//           Search
//           <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
//         </h3>
//         <div className="flex items-center rounded-full w-full py-2">
//           <input
//             type="text"
//             placeholder="Search Products"
//             value={search}
//             onChange={handleSearchChange}
//             className="w-full h-[46px] bg-[#D9D9D9] py-3 px-6 rounded-full focus:outline-none text-sm text-[#000000]"
//           />
//           <div className="border border-[#BFC2CC] p-3 font-[Poppins] rounded-full">
//             <img src={searchIcon} className="w-5 h-5" />
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-[#018D43] font-belfast font-medium text-base mb-1 flex items-center">
//          Categories 
//           <span className="flex-1 ml-2 border-b pt-2 border-[#D9D9D9]"></span>
//         </h3>
//         {filters.categories.length > 0 ? (
//           filters.categories.map((cat, idx) => (
//             <Accordion
//               key={idx}
//               className="!shadow-none !border-0 font-[Poppins] !bg-transparent"
//             >
//               <AccordionSummary
//                 className="!font-[Poppins]"
//                 expandIcon={<ExpandMoreIcon sx={{ color: "#000" }} />}
//               >
//                 <p className="font-regular text-sm text-[#404040] !font-[Poppins]">
//                   {cat.categoryName}
//                 </p>
//               </AccordionSummary>
//               {cat.products && cat.products.length > 0 && (
//                 <AccordionDetails className="flex flex-col text-[#8E8E8E] text-xs">
//                   {cat.products.map((p) => (
//                     <div
//                       key={p.productId}
//                       className="flex justify-between items-center"
//                     >
//                       <FormControlLabel
//                         control={
//                           <Checkbox
//                             size="small"
//                             checked={selectedProducts.includes(p.productId)}
//                             onChange={() => handleProductCheck(p.productId)}
//                           />
//                         }
//                         label={p.productName}
//                       />

//                       <p className = "text-[#8E8E8E] text-sm font-[Poppins] font-regular">({p.count})</p>
//                     </div>
//                   ))}
//                 </AccordionDetails>
//               )}
//             </Accordion>
//           ))
//         ) : (
//           <p className="text-gray-400 text-sm">Loading products...</p>
//         )}
//       </div>

//       <div>
//         <h3 className="text-[#018D43] font-belfast font-medium text-base mb-2 flex items-center">
//           Language
//           <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
//         </h3>
//         {filters.languages.length > 0 ? (
//           <div className="flex flex-col font-regular text-[#8E8E8E] text-x1">
//             {filters.languages.map((lang) => (
//               <div
//                 key={lang.languageId}
//                 className="flex justify-between items-center pl-[16px] !font-[Poppins]"
//               >
//                 <FormControlLabel
//                   className="!font-[Poppins]"
//                   control={
//                     <Checkbox
//                       size="small"
//                       checked={selectedLanguages.includes(lang.languageId)}
//                       onChange={() => handleLanguageCheck(lang.languageId)}
//                     />
//                   }
//                   label={lang.languageName}
//                 />

//                     <p className = "text-[#8E8E8E] text-sm font-[Poppins] font-regular">({lang.count})</p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-gray-400 text-sm pl-4">Loading languages...</p>
//         )}
//       </div>

//       <div>
//         <h3 className="text-[#018D43] font-belfast font-medium text-base mb-3 flex items-center">
//           Filter By Price
//           <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
//         </h3>
//         <div className="px-[24px] pb-0">
//           <Slider
//             value={priceRange}
//             onChange={handlePriceChange}
//             min={filters.minPrice ?? 0}
//             max={filters.maxPrice ?? 100}
//             step={5}
//             valueLabelDisplay="auto"
//             sx={{
//               color: "#018D43",
//               width: "calc(100% - 16px)",
//               ml: "0px",
//             }}
//           />
//         </div>
//         <div className="flex justify-between text-sm text-[#161616] px-[13px] pl-[4px]">
//           <span className="ps-[10px] font-medium">${priceRange[0]}</span>
//           <span className="pe-[14px] font-medium">${priceRange[1]}</span>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <div className="w-full">
//         <div className="w-[80%] mx-auto pt-[80px] lg:pt-[100px]">
//           <div className="relative">
//             <img
//               src={product}
//               className="h-[350px] w-full object-center rounded-2xl object-cover"
//               alt=""
//             />
//             <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
//               <h2 className="font-belfast font-semibold text-[40px]">
//                 Products
//               </h2>
//               <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
//                 <span>Home</span> <span>&gt;</span> <span>Products</span>
//               </p>
//             </div>
//           </div>

//           <div className="flex justify-between items-center mt-6 lg:hidden">
//             <div className="flex items-center bg-[#D9D9D9] rounded-full w-full py-3 px-3">
//               <img
//                 src={searchIcon}
//                 className="w-4 h-4 opacity-70"
//                 alt="search"
//               />
//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 value={search}
//                 onChange={handleSearchChange}
//                 className="w-full bg-transparent px-2 focus:outline-none text-sm text-[#000000]"
//               />
//             </div>

//             <button
//               onClick={toggleDrawer(true)}
//               className="ml-3 flex items-center cursor-pointer gap-1 bg-[#018D43] text-white px-4 py-3 rounded-full text-sm font-medium shadow-md"
//             >
//               <FilterListIcon fontSize="small" /> Filter
//             </button>
//           </div>

//           <div className="pt-[60px] flex flex-col xl:flex-row gap-10 w-full">
//             <div className="hidden lg:flex w-full xl:w-[29%]">
//               {FilterSidebar}
//             </div>

//             <Drawer
//               anchor="left"
//               open={drawerOpen}
//               onClose={toggleDrawer(false)}
//             >
//               {FilterSidebar}
//             </Drawer>

//             <div className="xl:w-[70%] flex flex-col gap-8">
//               <div className="flex items-center justify-between flex-wrap gap-3">
//                 <h2 className="font-belfast font-semibold xl:text-[24px] text-[#161616]">
//                   Featured Products
//                 </h2>

//                 <div className="flex items-center gap-1 pt-0.5">
//                   <span className="font-medium text-sm pt-0.2 text-[#BFC2CC]">
//                     Sort By:
//                   </span>
//                   <div className="relative inline-block">
//                     <select
//                       ref={selectRef}
//                       value={sortOption}
//                       onChange={handleSortChange}
//                       className="appearance-none bg-transparent rounded-md pr-6 font-[Poppins] text-sm text-[#000000] focus:outline-none cursor-pointer"
//                     >
//                       <option value="discountedPrice:asc">
//                         Price: Low to High
//                       </option>
//                       <option value="discountedPrice:desc">
//                         Price: High to Low
//                       </option>
//                       <option value="createdAt:desc">Newest</option>
//                     </select>
//                     <div className="pointer-events-none absolute inset-y-0 right-1 pt-0.5 flex items-center">
//                       <svg
//                         className="w-4 h-4 text-[#FFFFFF] rounded-md bg-[#018D43]"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M19 9l-7 7-7-7"
//                         />
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-wrap justify-center lg:justify-between items-center gap-y-3">
//                 {products.map((product, index) => (
//                   <ProductListing product={product} key={index} />
//                 ))}
//               </div>

//               <div className="flex gap-2 items-center justify-start mt-4">
//                 {Array.from({ length: totalPages }, (_, i) => i + 1)
//                   .filter(
//                     (p) =>
//                       p === 1 ||
//                       p === totalPages ||
//                       (p >= page - 1 && p <= page + 1)
//                   )
//                   .map((p, index, arr) => (
//                     <div key={p}>
//                       {index > 0 && arr[index - 1] !== p - 1 && (
//                         <span className="px-2 text-gray-400">...</span>
//                       )}
//                       <button
//                         onClick={() => handlePageClick(p)}
//                         className={`w-8 h-8 cursor-pointer font-semibold font-[Poppins] flex items-center justify-center rounded-full ${
//                           p === page
//                             ? "bg-[#018D43] text-white"
//                             : " hover:bg-gray-300"
//                         }`}
//                       >
//                         {p}
//                       </button>
//                     </div>
//                   ))}

//                 {page < totalPages && totalPages > 1 && (
//                   <button
//                     onClick={() => handlePageClick(page + 1)}
//                     className="px-4 py-1 cursor-pointer rounded-full text-[#161616]"
//                   >
//                     &gt;
//                   </button>
//                 )}

//                 {totalPages > 1 && (
//                   <button
//                     onClick={() => handlePageClick(totalPages)}
//                     className="px-4 py-1 border cursor-pointer border-[#BFC2CC] font-medium rounded-full text-sm font-[Poppins] transition"
//                   >
//                     Last
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AllProducts;




import searchIcon from "../../assets/images/search.png";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Slider,
  Checkbox,
  FormControlLabel,
  Drawer,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import product from "../../assets/images/product.jpg";
import { toast } from "react-toastify";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import ProductListing from "./ProductListing.jsx";
import Footer from "../footer/Footer.jsx";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [sortOption, setSortOption] = useState("createdAt:desc");
  const [filters, setFilters] = useState({ categories: [], languages: [] });
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [searchName, setSearchName] = useState("")
  const [priceRange, setPriceRange] = useState([10, 100]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectRef = useRef(null);

  useEffect(() => {
    getAllFiltersData();
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [searchName, sortOption, selectedProducts, selectedLanguages, priceRange, page]);

  const getAllFiltersData = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/categories/getAllFilters`
      );
      if (res.data.success && res.data.data) {
        const { categories, languages, minPrice, maxPrice, productCountPerLanguage } =
          res.data.data;

        const mergedLanguages =
          languages?.map((lang) => {
            const found = productCountPerLanguage?.find(
              (l) => l.languageId === lang.languageId
            );
            return {
              ...lang,
              count: found ? found.count : 0,
            };
          }) ?? [];

        setFilters({
          categories: categories || [],
          languages: mergedLanguages || [],
          minPrice: minPrice ?? 0,
          maxPrice: maxPrice ?? 100,
        });

      setPriceRange([minPrice ?? 0, maxPrice ?? 100]);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleProductCheck = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    setPage(1);
  };

  const handleLanguageCheck = (languageId) => {
    setSelectedLanguages((prev) =>
      prev.includes(languageId)
        ? prev.filter((id) => id !== languageId)
        : [...prev, languageId]
    );
    setPage(1);
  };

  const fetchProducts = async () => {
    try {
      const query = {
        page,
        limit: 9,
        search: searchName,
        sort: sortOption,
        minPrice: priceRange[0],
        maxPrice: priceRange[1],
      };

      if (selectedProducts.length)
        query.selectedProducts = selectedProducts.join(",");

      if (selectedLanguages.length)
        query.selectedLanguages = selectedLanguages.join(",");

      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/products/getProducts`,
        { params: query }
      );

      if (res.data.success) {
        setProducts(res.data.data);
        setTotalPages(res.data.totalPages);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleSearchClick = () => {
    setPage(1);
    setSearchName(search)
    fetchProducts();
  };


  const handleSortChange = (e) => {
    setSortOption(e.target.value);
    setPage(1);
  };

  const handlePriceChange = (e, newValue) => {
    setPriceRange(newValue);
    setPage(1);
  };

  const handlePageClick = (p) => setPage(p);

  useLayoutEffect(() => {
    if (selectRef.current) {
      const temp = document.createElement("span");
      temp.style.visibility = "hidden";
      temp.style.whiteSpace = "nowrap";
      temp.style.font = window.getComputedStyle(selectRef.current).font;
      temp.innerText =
        selectRef.current.options[selectRef.current.selectedIndex].text;
      document.body.appendChild(temp);
      const width = temp.offsetWidth + 40;
      selectRef.current.style.width = `${width}px`;
      document.body.removeChild(temp);
    }
  }, [sortOption]);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const FilterSidebar = (
    <div className="w-[75vw] lg:w-full  flex flex-col gap-8  pb-10 px-4 text-[#161616] font-[Poppins] bg-white h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-4 lg:hidden">
        <h3 className="text-[#018D43] font-belfast text-lg">Filters</h3>
        <IconButton onClick={toggleDrawer(false)}>
          <CloseIcon />
        </IconButton>
      </div>

      <div className="hidden lg:block">
        <h3 className="text-[#018D43] font-belfast font-medium text-base mb-1 flex items-center">
          Search
          <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
        </h3>
        <div className="flex items-center rounded-full w-full py-2">
          <input
            type="text"
            placeholder="Search Products"
            value={search}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown} 
            className="w-full h-[46px] bg-[#D9D9D9] py-3 px-6 rounded-full focus:outline-none text-sm text-[#000000]"
          />
          <div className="border border-[#BFC2CC] p-3 font-[Poppins] cursor-pointer rounded-full"  onClick={handleSearchClick}>
            <img src={searchIcon} className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-[#018D43] font-belfast font-medium text-base mb-1 flex items-center">
          Categories
          <span className="flex-1 ml-2 border-b pt-2 border-[#D9D9D9]"></span>
        </h3>
        {filters.categories.length > 0 ? (
          filters.categories.map((cat, idx) => (
            <Accordion
              key={idx}
              className="!shadow-none !border-0 font-[Poppins] !bg-transparent"
            >
              <AccordionSummary
                className="!font-[Poppins]"
                expandIcon={<ExpandMoreIcon sx={{ color: "#000" }} />}
              >
                <p className="font-regular text-sm text-[#404040] !font-[Poppins]">
                  {cat.categoryName}
                </p>
              </AccordionSummary>
              {cat.products && cat.products.length > 0 && (
                <AccordionDetails className="flex flex-col text-[#8E8E8E] text-xs">
                  {cat.products.map((p) => (
                    <div
                      key={p.productId}
                      className="flex justify-between items-center"
                    >
                      <FormControlLabel
                        control={
                          <Checkbox
                            size="small"
                            checked={selectedProducts.includes(p.productId)}
                            onChange={() => handleProductCheck(p.productId)}
                          />
                        }
                        label={p.productName}
                      />
                      <p className="text-[#8E8E8E] text-sm font-[Poppins] font-regular">
                        ({p.count ?? 0})
                      </p>
                    </div>
                  ))}
                </AccordionDetails>
              )}
            </Accordion>
          ))
        ) : (
          <p className="text-gray-400 text-sm">Loading products...</p>
        )}
      </div>

      {/* Language Filter */}
      <div>
        <h3 className="text-[#018D43] font-belfast font-medium text-base mb-2 flex items-center">
          Language
          <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
        </h3>
        {filters.languages.length > 0 ? (
          <div className="flex flex-col font-regular text-[#8E8E8E] text-x1">
            {filters.languages.map((lang) => (
              <div
                key={lang.languageId}
                className="flex justify-between items-center pl-[16px] !font-[Poppins]"
              >
                <FormControlLabel
                  className="!font-[Poppins]"
                  control={
                    <Checkbox
                      size="small"
                      checked={selectedLanguages.includes(lang.languageId)}
                      onChange={() => handleLanguageCheck(lang.languageId)}
                    />
                  }
                  label={lang.languageName}
                />
                <p className="text-[#8E8E8E] text-sm font-[Poppins] font-regular">
                  ({lang.count ?? 0})
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm pl-4">Loading languages...</p>
        )}
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-[#018D43] font-belfast font-medium text-base mb-3 flex items-center">
          Filter By Price
          <span className="flex-1 ml-2 pt-2 border-b border-[#D9D9D9]"></span>
        </h3>
        <div className="px-[24px] pb-0">
          <Slider
            value={priceRange}
            onChange={handlePriceChange}
            min={filters.minPrice }
            max={filters.maxPrice}
            step={5}
            valueLabelDisplay="auto"
            sx={{
              color: "#018D43",
              width: "calc(100% - 16px)",
              ml: "0px",
            }}
          />
        </div>
        <div className="flex justify-between text-sm text-[#161616] px-[13px] pl-[4px]">
          <span className="ps-[10px] font-medium">${priceRange[0]}</span>
          <span className="pe-[14px] font-medium">${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="w-full">
        <div className="w-[80%] mx-auto pt-[80px] lg:pt-[100px]">
          <div className="relative">
            <img
              src={product}
              className="h-[350px] w-full object-center rounded-2xl object-cover"
              alt=""
            />
            <div className="flex flex-col gap-1 absolute top-66 bg-white pe-5 rounded-tr-2xl">
              <h2 className="font-belfast font-semibold text-[40px]">
                Products
              </h2>
              <p className="text-[#404040] font-[Poppins] text-[16px] leading-[140%]">
                <span>Home</span> <span>&gt;</span> <span>Products</span>
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6 lg:hidden">
            <div className="flex items-center bg-[#D9D9D9] rounded-full w-full py-3 px-3">
              <img
                src={searchIcon}
                className="w-4 h-4 opacity-70 cursor-pointer"
                alt="search"
                 onClick={handleSearchClick}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown} 
                className="w-full bg-transparent px-2 focus:outline-none text-sm text-[#000000]"
              />
            </div>

            <button
              onClick={toggleDrawer(true)}
              className="ml-3 flex items-center cursor-pointer gap-1 bg-[#018D43] text-white px-4 py-3 rounded-full text-sm font-medium shadow-md"
            >
              <FilterListIcon fontSize="small" /> Filter
            </button>
          </div>

          <div className="pt-[60px] flex flex-col xl:flex-row gap-10 w-full">
            <div className="hidden lg:flex w-full xl:w-[29%]">
              {FilterSidebar}
            </div>

            <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
              {FilterSidebar}
            </Drawer>

            <div className="xl:w-[70%] flex flex-col gap-8">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h2 className="font-belfast font-semibold xl:text-[24px] text-[#161616]">
                  Featured Products
                </h2>

                <div className="flex items-center gap-1 pt-0.5">
                  <span className="font-medium text-sm pt-0.2 text-[#BFC2CC]">
                    Sort By:
                  </span>
                  <div className="relative inline-block">
                    <select
                      ref={selectRef}
                      value={sortOption}
                      onChange={handleSortChange}
                      className="appearance-none bg-transparent rounded-md pr-6 font-[Poppins] text-sm text-[#000000] focus:outline-none cursor-pointer"
                    >
                      <option value="discountedPrice:asc">
                        Price: Low to High
                      </option>
                      <option value="discountedPrice:desc">
                        Price: High to Low
                      </option>
                      <option value="createdAt:desc">Default</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-1 pt-0.5 flex items-center">
                      <svg
                        className="w-4 h-4 text-[#FFFFFF] rounded-md bg-[#018D43]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-between items-center gap-y-3">
                {products.map((product, index) => (
                  <ProductListing product={product} key={index} />
                ))}
              </div>

              {/* <div className="flex gap-2 items-center justify-start mt-4">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      (p >= page - 1 && p <= page + 1)
                  )
                  .map((p, index, arr) => (
                    <div key={p}>
                      {index > 0 && arr[index - 1] !== p - 1 && (
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => handlePageClick(p)}
                        className={`w-8 h-8 cursor-pointer font-semibold font-[Poppins] flex items-center justify-center rounded-full ${
                          p === page
                            ? "bg-[#018D43] text-white"
                            : " hover:bg-gray-300"
                        }`}
                      >
                        {p}
                      </button>
                    </div>
                  ))}

                {page < totalPages && totalPages > 1 && (
                  <button
                    onClick={() => handlePageClick(page + 1)}
                    className="px-4 py-1 cursor-pointer rounded-full text-[#161616]"
                  >
                    &gt;
                  </button>
                )}

                {totalPages > 1 && (
                  <button
                    onClick={() => handlePageClick(totalPages)}
                    className="px-4 py-1 border cursor-pointer border-[#BFC2CC] font-medium rounded-full text-sm font-[Poppins] transition"
                  >
                    Last
                  </button>
                )}
              </div> */}

                <div className="flex items-center justify-start mt-4 overflow-x-auto no-scrollbar space-x-2 whitespace-nowrap">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      (p >= page - 1 && p <= page + 1)
                  )
                  .map((p, index, arr) => (
                    <div key={p} className="inline-flex">
                      {index > 0 && arr[index - 1] !== p - 1 && (
                        <span className="px-2 text-gray-400">...</span>
                      )}
                      <button
                        onClick={() => handlePageClick(p)}
                        className={`w-8 h-8 flex items-center justify-center text-sm font-semibold font-[Poppins] rounded-full transition-all duration-200 ${
                          p === page
                            ? "bg-[#018D43] text-white"
                            : "hover:bg-gray-200 text-[#161616]"
                        }`}
                      >
                        {p}
                      </button>
                    </div>
                  ))}

                {page < totalPages && totalPages > 1 && (
                  <button
                    onClick={() => handlePageClick(page + 1)}
                    className="px-3 py-1 text-sm rounded-full text-[#161616] hover:bg-gray-200"
                  >
                    &gt;
                  </button>
                )}

                {totalPages > 1 && (
                  <button
                    onClick={() => handlePageClick(totalPages)}
                    className="px-3 py-1 border cursor-pointer border-[#BFC2CC] text-sm rounded-full font-medium hover:bg-gray-100"
                  >
                    Last
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllProducts;
