import { store } from '@wordpress/interactivity';

const POSITION_THRESHOLD = 5;
const DISPLAY_TIMEOUT = 3000;

let debouncedTimeoutId;

const { state, callbacks } = store( 'heading-navigator-block', {
	state: {
		headings: null,
		visible: false,
	},
	callbacks: {
		initHeadings: () => {
			const headingElements = document.querySelectorAll(
				'.wp-block-heading'
			);

			const headingPositions = new Map();

			headingElements.forEach( ( heading, index ) => {
				headingPositions.set( heading.offsetTop, heading );
			} );

			state.headings = headingPositions;
		},
		pageScrolled: ( event ) => {
			state.visible = true;

			clearTimeout( debouncedTimeoutId );
			debouncedTimeoutId = window.setTimeout( () => {
				state.visible = false;
			}, DISPLAY_TIMEOUT );
		},
	},
	actions: {
		scrollUp: () => {
			callbacks.initHeadings();

			const position = window.scrollY;
			const headingPositions = state.headings?.keys();

			const headingAbove = headingPositions.reduce(
				( acc, hPos ) =>
					hPos < position - POSITION_THRESHOLD ? hPos : acc,
				0
			);

			if ( headingAbove ) {
				const heading = state.headings.get( headingAbove );
				console.log( 'trying to scroll up to', heading );
				heading?.scrollIntoView( { behavior: 'smooth' } );
				return;
			}
			window.scrollTo( { top: 0, behavior: 'smooth' } );
		},
		scrollDown: () => {
			callbacks.initHeadings();

			const position = window.scrollY;
			const headingPositions = state.headings?.keys();

			const headingBelow = headingPositions.find(
				( hPos ) => hPos > position + POSITION_THRESHOLD
			);

			if ( headingBelow ) {
				const heading = state.headings.get( headingBelow );
				heading?.scrollIntoView( { behavior: 'smooth' } );
				return;
			}

			window.scrollTo( {
				top: document.documentElement.scrollHeight,
				behavior: 'smooth',
			} );
		},
	},
} );
