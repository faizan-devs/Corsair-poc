// Hardcoded
import { corsair } from '../server/corsair.ts';

corsair.github.api.repositories
	.star({
		owner: 'faizan-devs',
		repo: 'personal-portfolio',
	})
	.then((res) => {
		console.log(res);
	});
