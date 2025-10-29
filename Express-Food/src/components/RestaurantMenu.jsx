import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import ShimmerUI from "./Shimmer";
import ErrorBoundary from "./ErrorBoundary";
import MenuItemsAccordion from "./MenuItemsAccordion";

const RestaurantMenu = () => {
    const { restaurantId } = useParams();
    const { restaurantInfo, isLoading, error } = useRestaurantMenu(restaurantId);

    if (isLoading) return <ShimmerUI />;
    if (error) return <ErrorBoundary error={error} />;
    if (!restaurantInfo) return <ErrorBoundary error={new Error("No restaurant data found")} />;

    // console.log("restaurantId from useParams:", restaurantId);
    // console.log("restaurantInfo from hook:", restaurantInfo);

    // Finding restaurant info card
    const infoCard = restaurantInfo?.cards?.find(
     card => card?.card?.card?.info?.id?.toString() === restaurantId?.toString()
 ) || restaurantInfo?.cards?.[2] || {}; // fallback to third card if not found

    // Finding all menu cards (both grouped and individual)
    const menuCards = restaurantInfo?.cards?.filter(
        card => card?.groupedCard || card?.card?.card?.itemCards
    ) || [];
    // Extracting restaurant details with proper nesting
    const restaurantDetails = infoCard?.card?.card?.info || {};
    const {
        name = "Restaurant Name Not Available",
        cuisines = ["Cuisine information not available"],
        avgRating,
        city = "Location not specified",
        costForTwo,
        cloudinaryImageId = "",
        sla = {},
        totalRatings,
        locality
    } = restaurantDetails;

    // Format derived values
    const avgRatingString = avgRating?.toString() || "N/A";
    const costForTwoMessage = costForTwo ? `₹${costForTwo / 100} for two` : "Price information not available";
    const totalRatingsString = totalRatings ?
        `${totalRatings >= 1000 ? `${(totalRatings / 1000).toFixed(1)}K+` : totalRatings} ratings` : "";
    const areaName = locality || "Area not specified";
    const deliveryTime = sla?.deliveryTime ? `${sla.deliveryTime} mins` : "Delivery time not available";

    // Process all menu categories and items
    const getMenuCategories = () => {
        const categories = [];

        menuCards.forEach(card => {
            if (card.groupedCard) {
                card.groupedCard?.cardGroupMap?.REGULAR?.cards?.forEach(group => {
                    const groupCard = group?.card?.card;
                    if (!groupCard) return;

                    if (groupCard["@type"]?.includes("NestedItemCategory")) {
                        groupCard.categories?.forEach(subCategory => {
                            if (subCategory.itemCards?.length) {
                                categories.push({
                                    id: subCategory.title || groupCard.title,
                                    title: subCategory.title || groupCard.title,
                                    items: subCategory.itemCards.map(item => ({
                                        id: item.card.info.id,
                                        name: item.card.info.name,
                                        price: item.card.info.price ? item.card.info.price / 100 : 0,
                                        defaultPrice: item.card.info.defaultPrice ? item.card.info.defaultPrice / 100 : 0,
                                        description: item.card.info.description,
                                        imageId: item.card.info.imageId,
                                        isVeg: item.card.info.isVeg === 1,
                                        itemAttribute: item.card.info.itemAttribute
                                    }))
                                });
                            }
                        });
                    }
                    else if (groupCard.itemCards?.length) {
                        categories.push({
                            id: groupCard.title,
                            title: groupCard.title,
                            items: groupCard.itemCards.map(item => ({
                                id: item.card.info.id,
                                name: item.card.info.name,
                                price: item.card.info.price ? item.card.info.price / 100 : 0,
                                defaultPrice: item.card.info.defaultPrice ? item.card.info.defaultPrice / 100 : 0,
                                description: item.card.info.description,
                                imageId: item.card.info.imageId,
                                isVeg: item.card.info.isVeg === 1,
                                itemAttribute: item.card.info.itemAttribute
                            }))
                        });
                    }
                });
            }
            else if (card.card?.card?.itemCards?.length) {
                categories.push({
                    id: card.card.card.title || "Recommended",
                    title: card.card.card.title || "Recommended",
                    items: card.card.card.itemCards.map(item => ({
                        id: item.card.info.id,
                        name: item.card.info.name,
                        price: item.card.info.price ? item.card.info.price / 100 : 0,
                        defaultPrice: item.card.info.defaultPrice ? item.card.info.defaultPrice / 100 : 0,
                        description: item.card.info.description,
                        imageId: item.card.info.imageId,
                        isVeg: item.card.info.isVeg === 1,
                        itemAttribute: item.card.info.itemAttribute
                    }))
                });
            }
        });

        return categories;
    };

    const menuCategories = getMenuCategories();
    // console.log("menuCategories:", menuCategories);
    console.log("restaurantId from URL:", restaurantId);
    console.log("restaurantInfo data:", restaurantInfo);
    console.log("restaurantInfo:", restaurantInfo);


    return (
        <div className="max-w-4xl mx-auto bg-white">
            {/* Restaurant Header */}
            <div className="relative">
                <div className="h-48 bg-gray-200">
                    {cloudinaryImageId && (
                        <img
                            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1200,h_480/${cloudinaryImageId}`}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                <div className="relative px-4 -mt-16">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">{name}</h1>
                                <p className="text-sm mt-1 text-[rgb(255,82,0)] font-semibold">
                                    {Array.isArray(cuisines) ? cuisines.join(", ") : cuisines}
                                </p>
                                <p className="text-gray-500 text-xs mt-1">{areaName}, {city}</p>
                            </div>

                            <div className="border border-gray-200 rounded-md p-2 text-center min-w-[80px]">
                                <div className="flex items-center justify-center">
                                    <span className="text-green-600 font-bold text-lg">★</span>
                                    <span className="ml-1 font-bold text-gray-800">{avgRatingString}</span>
                                </div>
                                <hr className="my-1 border-gray-200" />
                                <p className="text-xs text-gray-500">{totalRatingsString}</p>
                            </div>
                        </div>

                        <div className="flex items-center mt-4 pt-4 border-t border-gray-100">
                            <div className="flex items-center mr-6">
                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="ml-2 text-sm text-gray-600">{deliveryTime}</span>
                            </div>
                            <div className="flex items-center">
                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <span className="ml-2 text-sm text-gray-600">{costForTwoMessage}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu Section */}
            <div className="px-4 py-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Menu</h2>
                <MenuItemsAccordion menuCategories={menuCategories} />
            </div>
        </div>
    );
};

export default RestaurantMenu;