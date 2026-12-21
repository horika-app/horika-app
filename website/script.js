// Horika home page interactions: camera styles and scroll reveal.

document.documentElement.classList.add('has-js');

const CAMERA_COLLECTION_COPY = 'Custom artwork designed for every camera type. Switching between cameras and film is now easier. Build your own custom cameras collection!';

const FORMAT_ART_VARIANTS = {
	'6x6': '120',
	'645': '120',
	pan: 'pan',
	wide: 'wide'
};

const FORMAT_LABELS = {
	'6x6': '6×6',
	'645': '645',
	pan: 'Pan',
	wide: 'Wide'
};

const CAMERA_STYLES = {
	horika: {
		color: '#81C7D4',
		description: CAMERA_COLLECTION_COPY
	},
	holka: {
		color: '#005CAF',
		description: CAMERA_COLLECTION_COPY
	},
	hana: {
		color: '#E87A90',
		description: CAMERA_COLLECTION_COPY
	},
	banana: {
		color: '#FBE251',
		description: CAMERA_COLLECTION_COPY
	}
};

function setupFilmFilters() {
	const chips = document.querySelectorAll('.filter-chip');
	const cards = document.querySelectorAll('.film-card');
	if (!chips.length || !cards.length) return;

	chips.forEach((chip) => {
		chip.addEventListener('click', () => {
			chips.forEach((item) => {
				const active = item === chip;
				item.classList.toggle('is-active', active);
				item.setAttribute('aria-pressed', String(active));
			});

			const filter = chip.dataset.filter;
			cards.forEach((card) => {
				card.hidden = filter !== 'all' && card.dataset.type !== filter;
			});
		});
	});
}

function setupCameraSwitcher() {
	const tabs = document.querySelectorAll('.camera-tab');
	const formats = document.querySelectorAll('.format-chip');
	const stage = document.getElementById('cameraStage');
	const art = document.getElementById('cameraArt');
	const name = document.getElementById('cameraName');
	const description = document.getElementById('cameraDescription');
	const label = document.getElementById('cameraArtLabel');
	if (!tabs.length || !stage || !art) return;

	let flavor = 'horika';
	let format = '6x6';

	function render() {
		const style = CAMERA_STYLES[flavor];
		const artVariant = FORMAT_ART_VARIANTS[format];
		const formatLabel = FORMAT_LABELS[format];
		stage.style.setProperty('--flavor-color', style.color);
		art.classList.add('is-switching');

		window.setTimeout(() => {
			art.src = `images/cameras/${flavor}-${artVariant}.svg`;
			art.alt = `Illustration of the ${flavor} camera in ${formatLabel} format`;
			art.classList.remove('is-switching');
		}, 140);

		if (name) name.textContent = flavor.charAt(0).toUpperCase() + flavor.slice(1);
		if (description) description.textContent = style.description;
		if (label) label.textContent = `${flavor.toUpperCase()} / ${formatLabel.toUpperCase()}`;
	}

	tabs.forEach((tab) => {
		tab.addEventListener('click', () => {
			if (tab.dataset.flavor === flavor) return;
			flavor = tab.dataset.flavor;
			tabs.forEach((item) => {
				const active = item === tab;
				item.classList.toggle('is-active', active);
				item.setAttribute('aria-selected', String(active));
			});
			render();
		});
	});

	formats.forEach((chip) => {
		chip.addEventListener('click', () => {
			if (chip.dataset.format === format) return;
			format = chip.dataset.format;
			formats.forEach((item) => {
				const active = item === chip;
				item.classList.toggle('is-active', active);
				item.setAttribute('aria-pressed', String(active));
			});
			render();
		});
	});
}

function setupReveal() {
	const items = document.querySelectorAll('.reveal');
	if (!items.length) return;
	if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		items.forEach((item) => item.classList.add('is-visible'));
		return;
	}

	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add('is-visible');
			observer.unobserve(entry.target);
		});
	}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

	items.forEach((item) => observer.observe(item));
}

function setupImageFallback() {
	document.addEventListener('error', (event) => {
		const target = event.target;
		if (target instanceof HTMLImageElement && !target.dataset.fallbackApplied) {
			target.dataset.fallbackApplied = 'true';
			target.style.visibility = 'hidden';
		}
	}, true);
}

document.addEventListener('DOMContentLoaded', () => {
	setupFilmFilters();
	setupCameraSwitcher();
	setupReveal();
	setupImageFallback();
});
