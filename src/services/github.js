import backupRepos from '../assets/repos_backup.json';

export const getRepos = async (username) => {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`);

    if (!response.ok) {
      return backupRepos;
    }

    const repos = await response.json();
    // Sin forks ni el repo que solo contiene el README del perfil
    return repos.filter((repo) => !repo.fork && repo.name !== username);
  } catch (error) {
    return backupRepos;
  }
};
