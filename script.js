//document.write("Hello World");
document.getElementById("findZip").addEventListener("click", function() 
{
    let zip = document.getElementById("zipInput").value;
    if(zip == "") // check to see if there is any input available
    {
        alert("No response, please try again!");
    }
    else
    {
        const apiLink = "http://api.zippopotam.us/us/" + zip;
        var client = new XMLHttpRequest();


        console.log(apiLink);
        client.open("GET", apiLink, true);
        client.onreadystatechange = function() 
        {
            if(client.readyState == 4) 
            {
                if(client.response == "{}") // Check if the Zip code exists or not
                {
                    document.getElementById("response").innerHTML = "Zip Code not found!"
                    document.getElementById("stateImage").src = "states/dog.png";
                }
                else
                {
                    const zipResponse = JSON.parse(client.responseText); // parse json to get individual information
                    document.getElementById("response").innerHTML = 
                    "The Zip Code " + + zipResponse["post code"] + " is a Zip Code that can be found in the city/area of " + zipResponse["places"][0]["place name"] +
                    ", " + zipResponse["places"][0]["state"] + ". It has a latitude of " + zipResponse["places"][0]["latitude"] + " and a longitude of " + 
                    zipResponse["places"][0]["longitude"] + " located in the " + zipResponse["country"] + ".";
                    document.getElementById("stateImage").src = "states/" + zipResponse["places"][0]["state abbreviation"] + ".svg"
                }
            };
        };

        client.send();
    }

});