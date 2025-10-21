import React from 'react'
import "./PropsProducts.css";
import { RiStarSFill } from "react-icons/ri";

let ProductsData = [
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/41b898eeea49cff4c3287ee74db21b4d.png_400x400q80.png_.avif",
        tittle: "Pack of 12 Mercedes Benz AMG Tin Metal Body Car Jeep Pull Back Die Cast Model Mercedes Benz G Class Wagon Toy Car For Kids 1'64 Scale High Quality Car Diecast Metal Cars Toys Vehicles For Kid, Metal Auto Racing Cars Children Toys Gifts",
        price: "Rs. 75",
        discount: "-75%",
        rating: "(301)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S6851bac42be4472fbe5f159584c939cbm.jpg_400x400q80.jpg_.avif",
        tittle: "Airsoft machine toy for kids",
        price: "Rs. 1,199",
        discount: "-33%",
        rating: "(200)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/9786c3854ed5279a0de3277b552219be.png_400x400q80.png_.avif",
        tittle: "Zayraz P9 Wireless Bluetooth Headphones With Mic Headsets Stereo Sound Earphones Sports Gaming Headphones Supports TF Zayraz Headphones",
        price: "Rs. 1,099",
        discount: "-50%",
        rating: "(1961)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/Sc4455b5f2d2e4f11ab4c5e91080271fbG.jpg_400x400q80.jpg_.avif",
        tittle: "Helicopter with Radio Remote Control and Hand Sensor Charging Helicopter 2 in 1 Toys with 3D Light Toys for Boys Kids (Indoor & Outdoor Flying)(Multicolour)",
        price: "Rs. 999",
        discount: "-50%",
        rating: "(194)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/91c4daf8379264a41356357c6d923d41.jpg_400x400q80.jpg_.avif",
        tittle: "Orignal P47 Wireless Headset Bluetooth Foldable On-Ear Headphone Wireless Earbuds Invisible Ultra Small Bluetooth Handfree for all cell phones",
        price: "Rs. 749",
        discount: "-75%",
        rating: "(518)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S6d83cb9f519c4152a7a99979ea8b8725c.jpg_400x400q80.jpg_.avif",
        tittle: "Premium Laptop bag, Travel bag",
        price: "Rs. 566",
        discount: "-43%",
        rating: "(322)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/3f9779181d6c16252d2e38f0abcd7d1d.jpg_400x400q80.jpg_.avif",
        tittle: "Essence for Her Women Perfume - Eau De Perfume - 100ml",
        price: "Rs. 489",
        discount: "-74%",
        rating: "(87)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S87a4b5d09c094005a8a7210307a27a71Q.jpg_400x400q80.jpg_.avif",
        tittle: "Stylish Hublot Man's Watch With Fragrant Belt Black Color Watch",
        price: "Rs. 999",
        discount: "-67%",
        rating: "(20)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S3524ff8a08ff43b0bdfb97b4bf938b77e.jpg_400x400q75.avif",
        tittle: "Loafers for men || Shoes for men || trending loafers for men",
        price: "Rs. 799",
        discount: "-43%",
        rating: "(280)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/4a2dffa4a9285b9a9755759ec6561a0b.jpg_400x400q80.jpg_.avif",
        tittle: "AirPods Pro TWS Wireless Earbuds - Bluetooth 5.0, Superior Sound Bass, Dual Earphones with Charging Case, Hands-Free Calling, and Extra Earbuds (Compatible with All Bluetooth Devices, iOS & Android)",
        price: "Rs. 675",
        discount: "-70%",
        rating: "(794)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/Sb78b27edd8c64e709b4a3b3c09c989f4w.jpg_400x400q80.jpg_.avif",
        tittle: "Adjustable Mobile Phone Stand with Microphone Holder for Table Desk Bed Black",
        price: "Rs. 139",
        discount: "-80%",
        rating: "(596)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S346e6f3f4d78457dae7bab183158cc13x.jpg_400x400q80.jpg_.avif",
        tittle: "Silicon Suction Pad Phone Holder Self-Adhesive Rubber Suction Mobile Holder Silicone Suction Phone Case - Suction Cup Phone Holder | Sticky Phone Grip Mount With 24 Suction Cups | Anti-Slip Suction Phone Case Mount For Shower mirror Silicone Mobile Stand",
        price: "Rs. 110",
        discount: "-68%",
        rating: "(729)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/Sc907c92cff0341c2821f7c6c0cc50ff33.jpg_400x400q80.jpg_.avif",
        tittle: "Power Bank J-Cell Original Power Bank 10000 mah for Portable Power Bank 4 Cables Type , Android Power Bank , iPhone Power Bank, Smart Fast Charging Power Bank",
        price: "Rs. 2,290",
        discount: "-67%",
        rating: "(115)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/3b1c3d3e32ecf89a32e50b0a14042d0e.jpg_720x720q80.jpg_.webp",
        tittle: "The Art of Being ALONE: Solitude Is My HOME, Loneliness Was My Cage Renuka Gavrani english novel KS",
        price: "Rs. 153",
        discount: "-0%",
        rating: "(1194)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/f621cc872475077466390d018620516c.png_400x400q80.png_.avif",
        tittle: "Transparent Lightweight Anti Glare UV Eyeglasses For Men and Women White Glasses for Boys and Girls",
        price: "Rs. 259",
        discount: "-68%",
        rating: "(612)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/fbd03319531804d10f1bbd15e9cea349.jpg_400x400q80.jpg_.avif",
        tittle: "Manual Water Pump | For 19 Liter Cans Large - Bottle Water Pump Dispenser |",
        price: "Rs. 380",
        discount: "-55%",
        rating: "(1320)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/8455640cfd00aa4504ccf513a2b4ca0d.jpg_400x400q80.jpg_.avif",
        tittle: "Best quality personalize High Shining ring with free name engraving with box",
        price: "Rs. 89",
        discount: "-78%",
        rating: "(178)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/92ed100803a8d0cf98945f5439460390.jpg_400x400q80.jpg_.avif",
        tittle: "Umrah Saving Box – Target 300,000 PKR | Islamic Coin Bank for Hajj & Umrah Fund",
        price: "Rs. 285",
        discount: "-43%",
        rating: "(1023)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/7b05e7e8f2198a4a20f41191442310cb.jpg_400x400q80.jpg_.avif",
        tittle: "Universal Bluetooth Hands-Free Earphone with Mic for All Smartphones",
        price: "Rs. 240",
        discount: "-76%",
        rating: "(93)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/9dbf644e7a5b87ad58ea87b35878b37e.jpg_400x400q80.jpg_.avif",
        tittle: "Airpods_pro protective Silicon case/cover - 360 protection for yourairpods_pro Anti Fall Protective Cover With Hook ( Case Only )",
        price: "Rs. 219",
        discount: "-71%",
        rating: "(142)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/b829d9164429f20393786d5c8bd0d459.jpg_400x400q80.jpg_.avif",
        tittle: "Brown Genuine Leather Wallet For Men/Premium Quality Leather Wallet For Men/Boys",
        price: "Rs. 289",
        discount: "-35%",
        rating: "(146)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S18e48c63a1dc4bb2bbf4ea8fcd5f2ff83.jpg_400x400q80.jpg_.avif",
        tittle: "BURNOUT.PK NEW TRENDY SUMMER COLLECTION HALF SLEEVE PRINTED TEES FOR MENS AND WOMENS",
        price: "Rs. 444",
        discount: "-44%",
        rating: "(42)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/ed7a13231376ea1c5b6e14f422d0e8a4.jpg_400x400q80.jpg_.avif",
        tittle: "Fashion Man Small Chest Bag Phone Pocket Cross Body Shoulder Fanny Pack Male Handbag Outdoor Neck Side Crossbody Gym Bags",
        price: "Rs. 549",
        discount: "-73%",
        rating: "(692)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/3d95cc296b098bfed71d40208160012e.jpg_400x400q80.jpg_.avif",
        tittle: "Blue New trendy fired printed premium quality tracksuit for men and boys",
        price: "Rs. 899",
        discount: "-65%",
        rating: "(153)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S2612b8fbc8034440b0c622ad02a7e989p.jpg_400x400q80.jpg_.avif",
        tittle: "(1pcs) mini diving fog light to type of cars, bikes, jeep, with two function colour white and yellow LED project lens (1pcs)",
        price: "Rs. 470",
        discount: "-57%",
        rating: "(421)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/0cbb9e2d0741f172c487802382602260.jpg_400x400q80.jpg_.avif",
        tittle: "Customized Cap With Your Name",
        price: "Rs. 350",
        discount: "-0%",
        rating: "(207)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/24e37eba788dc0bf77dc32a31119671f.jpg_400x400q80.jpg_.avif",
        tittle: "Aura black arabic dial watch for men & women unisex comfortable strap ultra thin black aura arabic dial watch matte black luxury aura arabic quartz watch high quality aura black luxury arabic watch",
        price: "Rs. 999",
        discount: "-55%",
        rating: "(146)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/d7762d2f9408b473ee33c79698392e75.jpg_400x400q80.jpg_.avif",
        tittle: "Ft-165 Computer Speakers With Heavy Bass,Subwoofer, Volume Control, 3.5mm Audio, USB Wired Powered Built-in Four Loudspeaker Diaphragm Multimedia Speaker for PC/Laptops/desktop/ Computer - High Quality By Qs",
        price: "Rs. 1,179",
        discount: "-21%",
        rating: "(572)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/51d6b2708b9e12364ef42619013a98ca.jpg_400x400q80.jpg_.avif",
        tittle: "Customized your name engraved pen with best gift box packing",
        price: "Rs. 155",
        discount: "-61%",
        rating: "(755)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/4eed21c18a3322d6ca5603dbab88c51b.png_400x400q80.png_.avif",
        tittle: "Automatic Counting And Non Counting Hand Gripper Adjustable ResistanAdjustable Hand Grip Power Exerciser Forearm Wrist Strengthener Gripper R-Shape Adjustable 5-60kg Adjustable hand grip power exerciser forearm wrist strengthener gripper, R Shape",
        price: "Rs. 244",
        discount: "-85%",
        rating: "(3276)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/341d2b40029b52bb94c5035e27be4e1d.png_400x400q80.png_.avif",
        tittle: "Light Weight Dry Iron - Imported - New Model - 1000 Watts",
        price: "Rs. 1,485",
        discount: "-50%",
        rating: "(1692)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/d9aa1ac13f853dc715165cab32604baa.jpg_400x400q80.jpg_.avif",
        tittle: "2pcs Men Long Sleeve Casual Sports Jacket And Trouser Set",
        price: "Rs. 1,499",
        discount: "-31%",
        rating: "(271)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/d0ee13bc4e2d146a326a943e133f7ca3.jpg_400x400q80.jpg_.avif",
        tittle: "USB Rechargeable Waterproof Zoomable LED Flashlight Torch Tial Clip - Flashlight Rechargeable Telescopic Zoom Torch Mini LED Light & Cable",
        price: "Rs. 399",
        discount: "-60%",
        rating: "(845)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/fd458f9650be81721c19f7eddedd3979.png_400x400q80.png_.avif",
        tittle: "USB Rechargeable Juicer Blender 6 Blades Electric Blender Mini Portable Personal Size Juicer Cup USB Rechargeable Mixer 380ml Food Grade Water Bottle Portable Fruit Juicer Machine",
        price: "Rs. 979",
        discount: "-0%",
        rating: "(249)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S9982dcc30fec4d3692d2bdd4319f6bb8D.jpg_400x400q80.jpg_.avif",
        tittle: "Smart Watch X8 Ultra 4G with All Social Media Apps (Whole Sale Rate)",
        price: "Rs. 2,150",
        discount: "-0%",
        rating: "(47)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/eaaf15d586988c2a44fc48789085d1b6.jpg_400x400q80.jpg_.avif",
        tittle: "PACK OF 8 ENGLISH NOVELS ( ATOMIC HABITS - THINK AND GROWW RICH - THEE PSYCHOLOGY OF MONEY - THE ART OF READING MIND - THE ART OF BEING ALONE - ATTITUDE IS EVERYTHINGS)BEST READING NOVELS.",
        price: "Rs. 921",
        discount: "-16%",
        rating: "(616)",
    },

    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/2b3fc2f283e30e249d3637ac3dc55ffd.jpg_400x400q80.jpg_.avif",
        tittle: "SAMSUNG ORIGINAL CHROMEBOOK 500C | 6 TO 8 HOURS BATTERY TIMING | PLAYSTORE SUPPORTED | 2GB RAM | 16GB SSD | MEMORY CARD SUPPORTED | FULL HD/ 11.6 DISPLAY | USA IMPORTED STOCK | FREE CHARGER & LAPTOP BAG GIFT",
        price: "Rs. 8,400",
        discount: "-33%",
        rating: "(16)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/Sfa76f9c3f93d471ca269cdf2b8cac0eab.jpg_400x400q80.jpg_.avif",
        tittle: "Kids Microphone for Singing, Wireless Bluetooth Karaoke Microphone for Adults, Portable Handheld Karaoke Machine, Toys for Boys and Girls Gift for Birthday Party (Blue)",
        price: "Rs. 999",
        discount: "-50%",
        rating: "(121)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/713049e0dfee464f1ce4453cfbcf0469.jpg_400x400q80.jpg_.avif",
        tittle: "5 Design & Multiple Colors School Bag for Boys & Girls Best Quality Backpack for College, University, Business, Travel, and Laptop | Durable, Stylish Backpack for Men & Women",
        price: "Rs. 843",
        discount: "-66%",
        rating: "(2175)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/ddd113232e9533cb11c24d86c83d9b1e.jpg_400x400q80.jpg_.avif",
        tittle: "Camera Lens Clip-On Set Fish Eye, Wide Angle, Macro for Mobile Phones",
        price: "Rs. 599",
        discount: "-60%",
        rating: "(129)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/Sd3a8ffd07bd64a65a6cb8f3a9f3c0e7db.jpg_400x400q80.jpg_.avif",
        tittle: "F3 Mobile Screen Magnifier 3D Enlarged Display Stand for Smartphones Eyes Protection",
        price: "Rs. 399",
        discount: "-56%",
        rating: "(1794)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/42af3489c5ee4280e3507b3306654283.jpg_400x400q80.jpg_.avif",
        tittle: "Mobile & Tablet Holder | Premier Quality Product | Adjustable and Flexible Stand | Compact Pocket Size | Easy to Carry | Best for Study and Office Use | Compatible with all size Mobiles",
        price: "Rs. 219",
        discount: "-45%",
        rating: "(1479)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/359d03af26f5625a4ab67276d81e3d88.jpg_400x400q75.avif",
        tittle: "Collar Mic 3.5mm Stereo MICK For Computer / Other Equipments Special Microphone For Recording Speaking Clear Sound Quality Best Price",
        price: "Rs. 299",
        discount: "-72%",
        rating: "(102)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/017a3734fe6baa59a75f8e9b29c582f0.jpg_400x400q75.avif",
        tittle: "Wireless Microphone Connector Type C to Iphone USB Android for Wireless Mic Lavalier Converter For K8 - K9 Mic - Type C to Iphone USB OTG Adopter",
        price: "Rs. 349",
        discount: "-29%",
        rating: "(10)",
    },
    {
        Image: "https://img.drz.lazcdn.com/g/kf/S096dfcaac38e4c6e88b5b18d2111f3f7Q.jpg_400x400q75.avif",
        tittle: "Samsung A70 OG Glass Screen Protectorl Full Glue Edge to Edge Protection High Quality Glass Screen Protector",
        price: "Rs. 250",
        discount: "-0%",
        rating: "(30)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/921a00da2b21df53a924dd4724487073.jpg_400x400q80.jpg_.avif",
        tittle: "Beast Fitness Rubber Coated Exercise Dumbbell ( Single Dumbbell Add to Cart Quantity 2 For Pair)",
        price: "Rs. 699",
        discount: "-50%",
        rating: "(3097)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/84ca4ca6283dbac8bd5f17b5b61fd2fb.jpg_400x400q80.jpg_.avif",
        tittle: "26cm Ring Light With Phone Holder & 3 Shades Of Colour For Videos Photography Studio & Lightining",
        price: "Rs. 693",
        discount: "-24%",
        rating: "(1054)",
    },
    {
        Image: "https://img.drz.lazcdn.com/static/pk/p/a3941422ed2432b7389c9f6537b1caf3.jpg_400x400q75.avif",
        tittle: "Wooden Deco Key chains with Photo and name",
        price: "Rs. 179",
        discount: "-55%",
        rating: "(449)",
    },
]
function PropsProducts() {
    return (

        <div>
            <h1>Daraz Products</h1>
            <div className='alingment'>
                {
                    ProductsData.map((products) => {
                        return <SingleProduct {...products} />
                    }
                    )
                }
            </div>
        </div>
    )
}

export default PropsProducts
function SingleProduct(props) {
    return (
        <div className='individual'>
            <img src={props.Image} alt="Products" />
            <div className="gapping">
                <p>{props.tittle}</p>
                <div className="pridis">
                    <h5>{props.price}</h5>
                    <h6>{props.discount}</h6>
                </div>
                <div className="iconsp">
                <div className="icons">
                    <RiStarSFill />
                    <RiStarSFill />
                    <RiStarSFill />
                    <RiStarSFill />
                    <RiStarSFill />

                </div>

                    <p>{props.rating}</p>
                    </div>
            </div>
        </div>
    )

}
