import React, { useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import { PiBuildingsFill } from "react-icons/pi";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const GithubSearch = () => {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `https://api.github.com/users/${username}`
      );
      setProfile(response.data);
      setError(null);
    } catch (error) {
      setProfile(null,error);
      setError("User Not Found");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#141d2f] text-white flex flex-col items-center gap-12 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mt-10 font-mono text-center">
        GitHub Profile Detective
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-4 w-full justify-center"
      >
        <input
          type="text"
          placeholder="Enter Github Username...."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-[90%] sm:w-[400px] md:w-[500px] lg:w-[600px]
                     bg-[#2b3d65] text-white px-6 py-4 text-xl font-mono
                     rounded-2xl shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]
                     placeholder-white outline-none border-none"
        />

        <button
          type="submit"
          className="bg-[#20428a] px-6 py-4 text-xl font-mono rounded-2xl
                     shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]
                     hover:bg-[#1a3570] transition"
        >
          Search
        </button>
      </form>

      {error && <p className="text-xl text-red-400">{error}</p>}

      {profile && (
        <div className="bg-[#1e2a47] w-[90%] sm:w-[500px] md:w-[600px] lg:w-[720px]
                        p-8 rounded-2xl shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]">

          <div className="flex flex-col md:flex-row gap-6">

            <img
              src={profile.avatar_url}
              alt="Avatar"
              className="w-[120px] h-[120px] md:w-[100px] md:h-[100px]
                         rounded-full border-4 border-[#20428a]
                         shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)] mx-auto md:mx-0"
            />

            <div className="flex-1">
              <div className="flex justify-between items-start w-full">
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <p className="text-gray-300 text-xs md:text-sm">
                  Joined: {new Date(profile.created_at).toLocaleDateString()}
                </p>
              </div>

              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-white mt-1 block"
              >
                @{profile.login}
              </a>


              <div className="bg-[#141d2f] mt-6 p-4 rounded-lg grid grid-cols-3 text-center
                              shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]">
                <p>
                  Repositories
                  <br />
                  <span className="text-[#1b47a4] text-2xl font-mono">
                    {profile.public_repos}
                  </span>
                </p>

                <p>
                  Followers
                  <br />
                  <span className="text-[#1b47a4] text-2xl font-mono">
                    {profile.followers}
                  </span>
                </p>

                <p>
                  Following
                  <br />
                  <span className="text-[#1b47a4] text-2xl font-mono">
                    {profile.following}
                  </span>
                </p>
              </div>

        
              <div className="flex gap-12 mt-6 text-sm">
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt /> {profile.location || "Not Available"}
                </p>
                <p className="flex items-center gap-2">
                  <PiBuildingsFill /> {profile.company || "Not Available"}
                </p>
              </div>

              <div className="flex flex-col gap-3 mt-6">

                {profile.twitter_username && (
                  <a
                    href={`https://twitter.com/${profile.twitter_username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#141d2f] px-4 py-2 rounded-xl w-[250px]
                               flex items-center justify-center gap-2"
                  >
                    <FaXTwitter /> {profile.twitter_username}
                  </a>
                )}

                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#141d2f] px-4 py-2 rounded-xl w-[250px]
                             flex items-center justify-center gap-2"
                >
                  <FaGithub /> View Profile
                </a>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default GithubSearch;
