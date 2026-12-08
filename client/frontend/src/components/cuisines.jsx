import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./styles/cuisines.css";
import "./styles/detailings.css";
import Navbar from "./navbar.jsx";
import Footer from "./footer.jsx";
import { recipeCatalog } from "./recipeCatalog";
import { getSavedRecipeIds } from "./savedRecipes";
import { buildFestivalSpread, pickRandomRecipe } from "./cuisineExperiences";
import { getExploredCuisineNames, setExploredCuisineNames } from "./cuisinePassport";

const cuisines = [
    {
        name: "Indian",
        image: "file_1705227477411.webp",
        description:
            "Indian food is a diverse and rich culinary tradition that reflects the culture, history, and geography.",
        link: "/indian",
    },
    {
        name: "Chinese",
        image: "file_1705227576621.webp",
        description:
            "Chinese cuisine encompasses a wide array of flavors, techniques, and regional specialties.",
        link: "/chinese",
    },
    {
        name: "Mexican",
        image: "file_1705227675913.jpg",
        description:
            "Mexican cuisine delights with its bold and spicy flavors, from savory tacos to zesty salsas.",
        link: "/mexican",
    },
    {
        name: "Italian",
        image: "file_1705227760374.jpg",
        description:
            "Italian cuisine enchants with its pasta, pizza, and gelato, a symphony of flavors from North to South.",
        link: "/italian",
    },
    {
        name: "American",
        image: "file_1705227862968.webp",
        description:
            "American cuisine is a diverse medley of regional tastes, from Southern barbecue to classic.",
        link: "/american",
    },
    {
        name: "French",
        image: "file_1705227931136.jpg",
        description:
            "French cuisine is renowned for its culinary artistry, blending exquisite flavors gastronomic masterpieces.",
        link: "/french",
    },
    {
        name: "Spanish",
        image: "file_1705228013528.jpg",
        description:
            "Spanish food is a vibrant tapestry of flavors, from paella's saffron-infused rice blending exquisite flavors.",
        link: "/spanish",
    },
    {
        name: "Japanese",
        image: "file_1705228188626.jpg",
        description:
            "Japanese cuisine is a harmonious blend of art and flavor, from delicate sushi to sizzling teppanyaki.",
        link: "/japanese",
    },
];

function Cuisines() {
    const [searchTerm, setSearchTerm] = useState("");
    const [cuisineFilter, setCuisineFilter] = useState("all");
    const [dietaryFilter, setDietaryFilter] = useState("all");
    const [timeFilter, setTimeFilter] = useState("all");
    const [savedOnly, setSavedOnly] = useState(false);
    const [savedRecipeIds, setSavedRecipeIdsState] = useState([]);
    const [savedRecipesError, setSavedRecipesError] = useState("");
    const [surpriseRecipeId, setSurpriseRecipeId] = useState(null);
    const [festivalSpread, setFestivalSpread] = useState([]);
    const [exploredCuisineNames, setExploredCuisineNamesState] = useState([]);
    const [passportError, setPassportError] = useState("");
    const [assistantMode, setAssistantMode] = useState("recipeFinder");
    const [assistantQuestion, setAssistantQuestion] = useState("");
    const [assistantLoading, setAssistantLoading] = useState(false);
    const [assistantError, setAssistantError] = useState("");
    const [assistantResult, setAssistantResult] = useState(null);

    useEffect(() => {
        try {
            setSavedRecipeIdsState(getSavedRecipeIds());
        } catch (error) {
            console.error("Unable to load saved recipes from browser storage.", error);
            setSavedRecipesError("Saved recipes are unavailable in this browser.");
        }
    }, []);

    useEffect(() => {
        try {
            setExploredCuisineNamesState(getExploredCuisineNames());
        } catch (error) {
            console.error("Unable to load the cuisine passport from browser storage.", error);
            setPassportError("Your cuisine passport is unavailable in this browser.");
        }
    }, []);

    const query = searchTerm.trim().toLowerCase();
    const filteredRecipes = recipeCatalog.filter((recipe) => {
        const searchableText = [
            recipe.name,
            recipe.cuisine,
            recipe.description,
            ...recipe.ingredients,
            ...recipe.steps,
        ].join(" ").toLowerCase();
        const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
        const matchesQuery = !query || searchableText.includes(query);
        const matchesCuisine = cuisineFilter === "all" || recipe.cuisine === cuisineFilter;
        const matchesDiet = dietaryFilter === "all" || recipe.dietary.includes(dietaryFilter);
        const matchesTime = timeFilter === "all"
            || (timeFilter === "30" && totalMinutes <= 30)
            || (timeFilter === "60" && totalMinutes <= 60)
            || (timeFilter === "over60" && totalMinutes > 60);
        const matchesSaved = !savedOnly || savedRecipeIds.includes(recipe.id);

        return matchesQuery && matchesCuisine && matchesDiet && matchesTime && matchesSaved;
    });

    function clearFilters() {
        setSearchTerm("");
        setCuisineFilter("all");
        setDietaryFilter("all");
        setTimeFilter("all");
        setSavedOnly(false);
        setSurpriseRecipeId(null);
        setFestivalSpread([]);
    }

    function resetRecommendations() {
        setSurpriseRecipeId(null);
        setFestivalSpread([]);
    }

    function updatePassport(nextNames) {
        try {
            setExploredCuisineNames(nextNames);
            setExploredCuisineNamesState(nextNames);
            setPassportError("");
        } catch (error) {
            console.error("Unable to update the cuisine passport in browser storage.", error);
            setPassportError("Couldn't update your cuisine passport. Check browser storage settings.");
        }
    }

    function stampCuisine(cuisineName) {
        if (!exploredCuisineNames.includes(cuisineName)) {
            updatePassport([...exploredCuisineNames, cuisineName]);
        }
    }

    function toggleCuisineStamp(cuisineName) {
        const nextNames = exploredCuisineNames.includes(cuisineName)
            ? exploredCuisineNames.filter((name) => name !== cuisineName)
            : [...exploredCuisineNames, cuisineName];

        updatePassport(nextNames);
    }

    function surpriseMe() {
        setSurpriseRecipeId(pickRandomRecipe(filteredRecipes)?.id || null);
    }

    function createFestivalSpread() {
        setFestivalSpread(buildFestivalSpread(filteredRecipes));
    }

    async function askCuisineAssistant(event) {
        event.preventDefault();

        const question = assistantQuestion.trim();
        const apiUrl = process.env.REACT_APP_AI_API_URL
            || (process.env.NODE_ENV === "development"
                ? "http://localhost:5000"
                : process.env.REACT_APP_API_URL);
        if (!apiUrl) {
            setAssistantError("The recipe service is not configured. Please try again later.");
            return;
        }

        setAssistantLoading(true);
        setAssistantError("");
        setAssistantResult(null);

        try {
            const recipes = recipeCatalog.map((recipe) => ({
                id: recipe.id,
                name: recipe.name,
                cuisine: recipe.cuisine,
                description: recipe.description,
                prepMinutes: recipe.prepMinutes,
                cookMinutes: recipe.cookMinutes,
                dietary: recipe.dietary,
                ingredients: recipe.ingredients,
                ...(assistantMode === "cookingAssistant" ? { steps: recipe.steps } : {}),
            }));
            const response = await axios.post(
                `${apiUrl.replace(/\/$/, "")}/api/cuisine-assistant`,
                { mode: assistantMode, question, recipes }
            );

            if (typeof response.data.answer !== "string" || !Array.isArray(response.data.recommendations)) {
                throw new Error("The AI guide returned an invalid response.");
            }

            const recommendations = response.data.recommendations
                .map((recommendation) => {
                    const recipe = recipeCatalog.find((item) => item.id === recommendation.id);
                    return recipe ? { recipe, reason: recommendation.reason } : null;
                })
                .filter(Boolean);

            setAssistantResult({ answer: response.data.answer, recommendations });
        } catch (error) {
            const message = error.response?.data?.msg || "The AI guide couldn't respond. Please try again.";
            setAssistantError(message);
        } finally {
            setAssistantLoading(false);
        }
    }

    const surpriseRecipe = filteredRecipes.find((recipe) => recipe.id === surpriseRecipeId);
    const stampedCuisineCount = cuisines.filter((cuisine) =>
        exploredCuisineNames.includes(cuisine.name)
    ).length;

    return (
        <div className="cuisinesPage">
            <Navbar />

            <section className="cuisinesSection">
                <div className="container">
                    <div className="cuisinesHeading">
                        <span className="recipeEyebrow">THE SVAADISHT RECIPE COLLECTION</span>
                        <h1 className="cuisines">Find your next favourite</h1>
                        <p>Search recipes by dish, ingredient, cuisine, or cooking time.</p>
                    </div>

                    <section className="aiCuisineGuide" aria-labelledby="ai-cuisine-guide-title">
                        <div className="aiCuisineGuideHeader">
                            <span className="recipeEyebrow">YOUR PERSONAL FOOD FESTIVAL GUIDE</span>
                            <h2 id="ai-cuisine-guide-title">Ask the AI cuisine guide</h2>
                            <p>Find a dish from what you have, or get a helpful cooking tip.</p>
                        </div>
                        <div className="aiGuideModes" role="group" aria-label="Choose AI help">
                            <button
                                type="button"
                                className={assistantMode === "recipeFinder" ? "isActive" : ""}
                                aria-pressed={assistantMode === "recipeFinder"}
                                onClick={() => {
                                    setAssistantMode("recipeFinder");
                                    setAssistantResult(null);
                                    setAssistantError("");
                                }}
                            >
                                Find me a recipe
                            </button>
                            <button
                                type="button"
                                className={assistantMode === "cookingAssistant" ? "isActive" : ""}
                                aria-pressed={assistantMode === "cookingAssistant"}
                                onClick={() => {
                                    setAssistantMode("cookingAssistant");
                                    setAssistantResult(null);
                                    setAssistantError("");
                                }}
                            >
                                Ask a cooking question
                            </button>
                        </div>
                        <form className="aiCuisineForm" onSubmit={askCuisineAssistant}>
                            <label htmlFor="ai-cuisine-question">
                                {assistantMode === "recipeFinder" ? "What are you craving or cooking with?" : "What would you like help with?"}
                            </label>
                            <textarea
                                id="ai-cuisine-question"
                                value={assistantQuestion}
                                onChange={(event) => setAssistantQuestion(event.target.value)}
                                placeholder={assistantMode === "recipeFinder"
                                    ? "e.g. I have tomatoes and rice; vegetarian, under 30 minutes"
                                    : "e.g. How do I keep vegetables crisp in a stir-fry?"}
                                maxLength={500}
                                required
                            />
                            <div className="aiCuisineFormFooter">
                                <span>Powered by Gemini. Don't include personal or sensitive information.</span>
                                <button type="submit" className="aiCuisineSubmit" disabled={assistantLoading || !assistantQuestion.trim()}>
                                    {assistantLoading ? "Thinking..." : assistantMode === "recipeFinder" ? "Find recipes" : "Get cooking help"}
                                </button>
                            </div>
                        </form>
                        {assistantError && <p className="aiCuisineError" role="alert">{assistantError}</p>}
                        {assistantResult && (
                            <div className="aiCuisineAnswer" aria-live="polite">
                                <p>{assistantResult.answer}</p>
                                {assistantResult.recommendations.length > 0 && (
                                    <div className="aiRecipeRecommendations">
                                        {assistantResult.recommendations.map(({ recipe, reason }) => (
                                            <article className="aiRecipeRecommendation" key={recipe.id}>
                                                <div>
                                                    <span>{recipe.cuisine} · {recipe.prepMinutes + recipe.cookMinutes} min</span>
                                                    <h3>{recipe.name}</h3>
                                                    <p>{reason}</p>
                                                </div>
                                                <Link
                                                    to={`${recipe.path}#${recipe.id}`}
                                                    className="aiRecipeLink"
                                                    onClick={() => stampCuisine(recipe.cuisine)}
                                                >
                                                    View recipe
                                                </Link>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </section>

                    <section className="recipeFinder" aria-labelledby="recipe-finder-title">
                        <div className="recipeFinderHeading">
                            <div>
                                <span className="recipeEyebrow">A LITTLE INSPIRATION</span>
                                <h2 id="recipe-finder-title">Explore recipes</h2>
                            </div>
                            <div className="recipeFinderActions">
                                <button
                                    type="button"
                                    className="inspirationButton"
                                    onClick={surpriseMe}
                                    disabled={filteredRecipes.length === 0}
                                >
                                    Surprise me
                                </button>
                                <button
                                    type="button"
                                    className="inspirationButton festivalButton"
                                    onClick={createFestivalSpread}
                                    disabled={filteredRecipes.length === 0}
                                >
                                    Build a festival spread
                                </button>
                                <button type="button" className="clearFiltersButton" onClick={clearFilters}>
                                    Clear filters
                                </button>
                            </div>
                        </div>

                        <div className="recipeFilters">
                            <label className="recipeSearchField" htmlFor="recipe-search">
                                <span>Search recipes</span>
                                <input
                                    id="recipe-search"
                                    type="search"
                                    value={searchTerm}
                                    onChange={(event) => {
                                        resetRecommendations();
                                        setSearchTerm(event.target.value);
                                    }}
                                    placeholder="Try biryani, tomato, or rice"
                                />
                            </label>

                            <label htmlFor="cuisine-filter">
                                <span>Cuisine</span>
                                <select id="cuisine-filter" value={cuisineFilter} onChange={(event) => {
                                    resetRecommendations();
                                    setCuisineFilter(event.target.value);
                                }}>
                                    <option value="all">All cuisines</option>
                                    {cuisines.map((cuisine) => (
                                        <option key={cuisine.name} value={cuisine.name}>{cuisine.name}</option>
                                    ))}
                                </select>
                            </label>

                            <label htmlFor="dietary-filter">
                                <span>Dietary</span>
                                <select id="dietary-filter" value={dietaryFilter} onChange={(event) => {
                                    resetRecommendations();
                                    setDietaryFilter(event.target.value);
                                }}>
                                    <option value="all">Any preference</option>
                                    <option value="Vegetarian">Vegetarian</option>
                                    <option value="Vegan">Vegan</option>
                                </select>
                            </label>

                            <label htmlFor="time-filter">
                                <span>Total time</span>
                                <select id="time-filter" value={timeFilter} onChange={(event) => {
                                    resetRecommendations();
                                    setTimeFilter(event.target.value);
                                }}>
                                    <option value="all">Any duration</option>
                                    <option value="30">Up to 30 min</option>
                                    <option value="60">Up to 60 min</option>
                                    <option value="over60">Over 60 min</option>
                                </select>
                            </label>
                        </div>

                        <div className="recipeFinderStatus">
                            <label className="savedOnlyToggle">
                                <input
                                    type="checkbox"
                                    checked={savedOnly}
                                    onChange={(event) => {
                                        resetRecommendations();
                                        setSavedOnly(event.target.checked);
                                    }}
                                />
                                <span>Show saved recipes</span>
                            </label>
                            <p aria-live="polite">
                                {filteredRecipes.length} {filteredRecipes.length === 1 ? "recipe" : "recipes"}
                            </p>
                        </div>
                        {savedRecipesError && <p className="savedRecipesError" role="status">{savedRecipesError}</p>}
                        {surpriseRecipe && (
                            <section className="surpriseRecipe" aria-live="polite">
                                <img src={surpriseRecipe.image} alt="" loading="lazy" />
                                <div>
                                    <span className="recipeEyebrow">TONIGHT'S FESTIVAL PICK</span>
                                    <h3>{surpriseRecipe.name}</h3>
                                    <p>{surpriseRecipe.cuisine} · {surpriseRecipe.prepMinutes + surpriseRecipe.cookMinutes} min</p>
                                </div>
                                <Link
                                    to={`${surpriseRecipe.path}#${surpriseRecipe.id}`}
                                    className="btn cuisineBtn"
                                    onClick={() => stampCuisine(surpriseRecipe.cuisine)}
                                >
                                    Explore this recipe
                                </Link>
                            </section>
                        )}
                        {festivalSpread.length > 0 && (
                            <section className="festivalSpread" aria-live="polite" aria-labelledby="festival-spread-title">
                                <div className="festivalSpreadHeading">
                                    <div>
                                        <span className="recipeEyebrow">A PASSPORT-FRIENDLY TASTING TOUR</span>
                                        <h3 id="festival-spread-title">Your festival spread</h3>
                                        <p>Three picks from different cuisines, chosen from your current filters.</p>
                                    </div>
                                    <button type="button" className="clearFiltersButton" onClick={createFestivalSpread}>
                                        Mix it up
                                    </button>
                                </div>
                                <div className="festivalSpreadRecipes">
                                    {festivalSpread.map((recipe, index) => (
                                        <article className="festivalSpreadRecipe" key={recipe.id}>
                                            <span className="festivalSpreadNumber">{index + 1}</span>
                                            <img src={recipe.image} alt="" loading="lazy" />
                                            <div>
                                                <span>{recipe.cuisine} · {recipe.prepMinutes + recipe.cookMinutes} min</span>
                                                <h4>{recipe.name}</h4>
                                            </div>
                                            <Link
                                                to={`${recipe.path}#${recipe.id}`}
                                                className="festivalRecipeLink"
                                                onClick={() => stampCuisine(recipe.cuisine)}
                                            >
                                                View recipe
                                            </Link>
                                        </article>
                                    ))}
                                </div>
                                {festivalSpread.length < 3 && (
                                    <p className="festivalSpreadNote">
                                        Only {festivalSpread.length} recipe{festivalSpread.length === 1 ? "" : "s"} match right now. Adjust your filters for a fuller spread.
                                    </p>
                                )}
                            </section>
                        )}

                        {filteredRecipes.length > 0 ? (
                            <div className="row g-4">
                                {filteredRecipes.map((recipe) => (
                                    <div className="col-12 col-sm-6 col-xl-3" key={recipe.id}>
                                        <article className="card recipeSearchCard h-100">
                                            <Link
                                                to={`${recipe.path}#${recipe.id}`}
                                                className="recipeSearchImageLink"
                                                aria-label={`View ${recipe.name} recipe`}
                                                onClick={() => stampCuisine(recipe.cuisine)}
                                            >
                                                <img src={recipe.image} className="recipeSearchImage" alt={recipe.name} loading="lazy" />
                                            </Link>
                                            <div className="card-body">
                                                <div className="recipeCardMeta">
                                                    <span>{recipe.cuisine}</span>
                                                    <span>{recipe.prepMinutes + recipe.cookMinutes} min</span>
                                                </div>
                                                <h3 className="card-title">{recipe.name}</h3>
                                                <p className="card-text">{recipe.description}</p>
                                                <div className="recipeDietTags">
                                                    {recipe.dietary.map((diet) => <span key={diet}>{diet}</span>)}
                                                </div>
                                                <Link
                                                    to={`${recipe.path}#${recipe.id}`}
                                                    className="btn cuisineBtn"
                                                    onClick={() => stampCuisine(recipe.cuisine)}
                                                >
                                                    View recipe
                                                </Link>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="recipeEmptyState">
                                <h3>No recipes match those filters yet</h3>
                                <p>Try a different ingredient or clear a filter to explore more dishes.</p>
                                <button type="button" className="btn cuisineBtn" onClick={clearFilters}>Show all recipes</button>
                            </div>
                        )}
                    </section>

                    <section className="cuisineDirectory" aria-labelledby="cuisine-directory-title">
                        <div className="cuisineDirectoryHeading">
                            <span className="recipeEyebrow">TRAVEL THROUGH TASTE</span>
                            <h2 id="cuisine-directory-title">Browse by cuisine</h2>
                        </div>
                        <section className="cuisinePassport" aria-labelledby="cuisine-passport-title">
                            <div className="cuisinePassportHeading">
                                <div>
                                    <span className="recipeEyebrow">YOUR FOOD FESTIVAL JOURNEY</span>
                                    <h3 id="cuisine-passport-title">Cuisine passport</h3>
                                    <p>Collect a stamp for every food culture you explore.</p>
                                </div>
                                <div className="passportProgress">
                                    <strong>{stampedCuisineCount} <span>/ {cuisines.length}</span></strong>
                                    <progress value={stampedCuisineCount} max={cuisines.length} aria-label={`${stampedCuisineCount} of ${cuisines.length} cuisines explored`} />
                                    <span>cuisines explored</span>
                                </div>
                            </div>
                            <div className="passportStamps">
                                {cuisines.map((cuisine) => {
                                    const isStamped = exploredCuisineNames.includes(cuisine.name);

                                    return (
                                        <button
                                            type="button"
                                            className={`passportStamp${isStamped ? " isStamped" : ""}`}
                                            key={cuisine.name}
                                            aria-pressed={isStamped}
                                            onClick={() => toggleCuisineStamp(cuisine.name)}
                                        >
                                            <span className="passportStampMark" aria-hidden="true">{isStamped ? "✓" : "+"}</span>
                                            <span>{cuisine.name}</span>
                                            <small>{isStamped ? "Explored" : "Stamp"}</small>
                                        </button>
                                    );
                                })}
                            </div>
                            {passportError && <p className="passportError" role="status">{passportError}</p>}
                        </section>
                        <div className="row g-4">
                            {cuisines.map((cuisine) => (
                                <div className="col-12 col-sm-6 col-lg-3" key={cuisine.name}>
                                    <div className="card cuisineCard h-100">
                                        <img
                                            src={`${process.env.REACT_APP_API_URL}/details/${cuisine.image}`}
                                            className="card-img-top cuisineImage"
                                            alt={`${cuisine.name} cuisine`}
                                            loading="lazy"
                                        />
                                        {exploredCuisineNames.includes(cuisine.name) && (
                                            <span className="cuisineCardStamp">Passport stamped</span>
                                        )}
                                        <div className="card-body">
                                            <h3 className="card-title">{cuisine.name}</h3>
                                            <p className="card-text">{cuisine.description}</p>
                                            <Link
                                                to={cuisine.link}
                                                className="btn cuisineBtn"
                                                onClick={() => stampCuisine(cuisine.name)}
                                            >
                                                Explore cuisine
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Cuisines;
