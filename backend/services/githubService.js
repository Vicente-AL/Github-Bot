const axios = require("axios");

const GITHUB_API = "https://api.github.com";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const githubAxios = axios.create({
  baseURL: GITHUB_API,
  headers: {
    Accept: "application/vnd.github.v3+json",
    ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }),
  },
});

class GitHubService {
  async getUserInfo(username) {
    try {
      const response = await githubAxios.get(`/users/${username}`);
      const user = response.data;

      return {
        username: user.login,
        name: user.name,
        email: user.email,
        bio: user.bio,
        location: user.location,
        company: user.company,
        avatar: user.avatar_url,
        profile: user.html_url,
        public_repos: user.public_repos,
        followers: user.followers,
        following: user.following,
      };
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error(`User "${username}" not found`);
      }
      throw new Error(`Failed to fetch user info: ${error.message}`);
    }
  }

  async getRepoContributors(owner, repo) {
    try {
      const response = await githubAxios.get(
        `/repos/${owner}/${repo}/contributors`
      );
      const contributors = response.data;

      // Fetch detailed info for each contributor (including email)
      const detailedContributors = await Promise.all(
        contributors.slice(0, 30).map(async (contributor) => {
          try {
            const userInfo = await this.getUserInfo(contributor.login);
            return {
              ...userInfo,
              contributions: contributor.contributions,
            };
          } catch (error) {
            console.error(
              `Failed to fetch info for ${contributor.login}:`,
              error.message
            );
            return {
              username: contributor.login,
              email: null,
              avatar: contributor.avatar_url,
              profile: contributor.html_url,
              contributions: contributor.contributions,
            };
          }
        })
      );

      return detailedContributors;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error(`Repository "${owner}/${repo}" not found`);
      }
      throw new Error(`Failed to fetch contributors: ${error.message}`);
    }
  }

  async searchUsers(query) {
    try {
      const response = await githubAxios.get(`/search/users`, {
        params: { q: query, per_page: 20 },
      });

      const users = response.data.items;

      // Fetch detailed info for each user (including email)
      const detailedUsers = await Promise.all(
        users.map(async (user) => {
          try {
            return await this.getUserInfo(user.login);
          } catch (error) {
            console.error(
              `Failed to fetch info for ${user.login}:`,
              error.message
            );
            return {
              username: user.login,
              email: null,
              avatar: user.avatar_url,
              profile: user.html_url,
            };
          }
        })
      );

      return detailedUsers;
    } catch (error) {
      throw new Error(`Failed to search users: ${error.message}`);
    }
  }
}

module.exports = new GitHubService();
