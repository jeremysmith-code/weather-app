import { Welcome } from "../welcome/welcome";
import react from "react";
import { Form, isRouteErrorResponse, Link, useRouteError } from "react-router";
export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }) {
  // fetch data from the api
  // this only runs on the server

  //retrieve the city name from the url search
  let url = new URL(request.url);
  console.log({ url });

  let searchParams = url.searchParams;
  let city = searchParams.get("city") || `Nairobi`;

  console.log({ city });

  let res = await fetch(
    ` https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`,
  );
  let weatherData = await res.json();

  // return the fetched data on the component to be displayed
  return weatherData;
}

export default function Home({ loaderData }) {
  return (
    <div className="flex justify-center text-white m-10">
      <div
        className={`h-screen ${loaderData.weather[0].description.includes("rain") ? "bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk7ahg8IiRserh3JBIgMCOPXxchDljs4PfQw&s)]" : "bg-[url(https://npr.brightspotcdn.com/dims4/default/dd9b4a2/2147483647/strip/true/crop/1200x630+0+22/resize/1200x630!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Flegacy%2Fimages%2Famos-images%2Fheavy_raindrops.jpg)]"} 
         bg-cover bg-no-repeat p-20`}
      >
        <h1 className="font-bold mb-80">the weather</h1>
        <div className="grid grid-cols-3 gap-5">
          <span className="font-bold text-7xl">
            {loaderData.main.temp.toFixed(0)}&deg;
          </span>

          <p className="grid grid-rows-2  ">
            <span className=" text-5xl">{loaderData.name}</span>
            6:09-Monday, 9 Sep '19
          </p>
          <span className="grid grid-rows-2">
            <img
              src={`https://openweathermap.org/img/wn${loaderData.weather[0].icon}@2x.png`}
              alt=""
            />
            <p>Cloudy</p>
          </span>
        </div>
      </div>
      <div className="bg-[#422935] p-10 ">
        <Form>
          <div className="flex gap-20">
            <input
              type="text"
              name="city"
              defaultValue={loaderData.name || ""}
              placeholder="Add another location"
              className="border-b border-gray-200"
            />
            <button className="bg-amber-400 p-3 active:scale-[.97] transition ease-in-out duration-300">
              <img src="icons8-search-30.png" />
            </button>
          </div>
        </Form>
        <ul className="mt-10 ">
          <li className="mt-5">
            <Link to="/?city=birmingham" className="hover:underline">
              Birmingham
            </Link>
          </li>
          <li className="mt-5">
            <Link to="/?city=manchester" className="hover:underline">
              Manchester
            </Link>
          </li>
          <li className="mt-5">
            <Link to="/?city=new york" className="hover:underline">
              New York
            </Link>
          </li>
          <li className="mt-5">
            <Link to="/?city=carlifonia" className="hover:underline">
              Carlifonia
            </Link>
          </li>
        </ul>
        <h2 className="my-10  border-t border-gray-400 ">Weather Details</h2>
        <span className="grid grid-cols-2 gap-50 mt-5 ">
          <p>Cloudy</p>
          <p>{loaderData.clouds.all}</p>
        </span>
        <span className="grid grid-cols-2 gap-50 mt-5">
          <p>Humidity</p>
          <p>{loaderData.main.humidity}%</p>
        </span>
        <span className="grid grid-cols-2 gap-50 mt-5">
          <p>Wind</p>
          <p>{loaderData.wind.speed}km/h</p>
        </span>
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
      </div>
    );
  } else if (error instanceof Error) {
    console.error(error);
    return (
      <div className="flex justify-center items-center bg-gray-300 h-screen">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-red-600 font-bold text-7xl">Error</h1>
          <img src="error.svg" alt="" className="w-200" />
          <p className="text-red-600">{error.message}</p>

          <Link
            to="/"
            className="text-white px-4 py-2  bg-blue-800 hover:underline rounded-lg active:scale-[.97] transition ease-in-out duration-300 "
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
