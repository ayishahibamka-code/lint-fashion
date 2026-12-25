export type LintProduct = {
	slug: string;
	name: string;
	kind: string;
	price: string;
	priceValue: number;
	tag: string;
	color: { name: string; value: string };
	description: string;
	fit: string;
	styledImageCount?: number;
	images: string[];
};

export const products: LintProduct[] = [
	{ slug: 'sunshine-gingham-tee', name: 'Sunshine Gingham Tee', kind: 'PRINTED', price: '₹1,499', priceValue: 1499, tag: 'JUST DROPPED', color: { name: 'Butter Daisy', value: '#f2d66e' }, description: 'A little sunshine for everyday. Soft butter-yellow cotton meets a dainty floral gingham yoke for a playful, easy-to-style favourite.', fit: 'Relaxed straight fit with an easy crew neck and short sleeves.', styledImageCount: 2, images: ['/images/lint-real-sunshine.webp', '/images/upload-sunshine-tailored.webp', '/products/sunshine-gingham-front.jpg', '/products/sunshine-gingham-back.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'petal-collar-tee', name: 'Petal Collar Tee', kind: 'T-SHIRTS', price: '₹1,699', priceValue: 1699, tag: 'NEW', color: { name: 'Mulberry', value: '#70252f' }, description: 'A rich mulberry tee finished with a contrast floral collar and matching sleeve cuffs. A thoughtful little detail makes this everyday shape feel special.', fit: 'An easy relaxed fit with a softly curved, layered hem.', images: ['/images/lint-real-petal.webp', '/products/petal-collar-front.jpg', '/products/petal-collar-back.jpg', '/products/petal-collar-detail.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'everyday-snap-layer', name: 'Everyday Snap Layer', kind: 'OVERSIZED', price: '₹1,899', priceValue: 1899, tag: '', color: { name: 'Ivory & Lint Red', value: '#e9dfd1' }, description: 'A soft ivory short-sleeve layer with a curved snap front, a peek of Lint red, and adjustable drawcord details at the hem.', fit: 'Roomy, easy layering fit with adjustable side drawcords.', images: ['/images/lint-real-everyday-snap.webp', '/images/lifestyle-everyday-snap.jpg', '/products/everyday-snap-front.jpg', '/products/everyday-snap-back.jpg', '/products/everyday-snap-detail.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'sage-illusion-tee', name: 'Sage Illusion Tee', kind: 'T-SHIRTS', price: '₹1,599', priceValue: 1599, tag: '', color: { name: 'Sage & Butter', value: '#91a991' }, description: 'A playful two-tone tee with a sage overlay effect, buttery contrast sleeves, scalloped edges, and hand-drawn stitch details.', fit: 'Comfortable relaxed fit with a softly curved hem.', images: ['/images/lint-real-sage.webp', '/images/lifestyle-sage-illusion.jpg', '/products/sage-illusion-front.jpg', '/products/sage-illusion-back.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'daisy-tie-top', name: 'Daisy Tie Top', kind: 'PRINTED', price: '₹1,899', priceValue: 1899, tag: 'BESTSELLER', color: { name: 'Daisy Blue', value: '#a5c8ce' }, description: 'A soft blue fitted top with a crisp collar, tiny daisy sleeves, and adjustable side ties. A cheerful statement piece with lovely close-up details.', fit: 'Closer fit through the body with adjustable ruched side ties.', styledImageCount: 2, images: ['/images/lint-real-daisy.webp', '/images/style-daisy-ink-indigo-denim.jpg', '/products/daisy-tie-front.jpg', '/products/daisy-tie-back.jpg', '/products/daisy-tie-detail.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'daydreamer-tee', name: 'Daydreamer Tee', kind: 'OVERSIZED', price: '₹1,699', priceValue: 1699, tag: '', color: { name: 'Espresso & Sage', value: '#292322' }, description: 'An espresso oversized tee with embroidered Daydreamer lettering, a tiny bow, gingham cuffs, and matching hem accents.', fit: 'Generous, oversized fit with contrast gingham trim.', styledImageCount: 3, images: ['/images/lint-real-daydreamer.webp', '/images/style-daydreamer-vintage-sage-denim.jpg', '/images/style-daydreamer-offwhite-trousers.jpg', '/products/daydreamer-front.jpg', '/products/daydreamer-back.jpg', '/images/lint-size-guide.svg'] },
	{ slug: 'gingham-ruffle-tee', name: 'Gingham Ruffle Tee', kind: 'PRINTED', price: '₹1,699', priceValue: 1699, tag: '', color: { name: 'Ivory & Lint Red', value: '#f0e7d9' }, description: 'A sweet ivory tee with a soft draped neckline, contrast red sleeve trim, tiny stitched accents, and a gingham underlayer.', fit: 'Relaxed fit with a playful layered hem and shoulder detail.', images: ['/images/lint-real-gingham.webp', '/images/lint-campaign-gingham.jpg', '/products/gingham-ruffle-front.jpg', '/products/gingham-ruffle-back.jpg', '/products/gingham-ruffle-detail.jpg', '/images/lint-size-guide.svg'] },
];

