import { store, getContext } from '@wordpress/interactivity';

const POSITION_THRESHOLD = 100;

// In seconds, this value will be converted to ms in code below.
const DISPLAY_TIMEOUT = 3;

let debouncedTimeoutId;

const { state, callbacks } = store( 'heading-navigator-block', {
	state: {
		headings: null,
		visible: false,
	},
	callbacks: {
		initHeadings: () => {
			const headingElements =
				document.querySelectorAll( '.wp-block-heading' );

			const headingPositions = new Map();

			headingElements.forEach( ( heading, index ) => {
				const top = heading.getBoundingClientRect()?.top + window.scrollY;
				if ( Number.isFinite( top ) ) {
					headingPositions.set( top, heading );
				}
			} );

			state.headings = headingPositions;
		},
		pageScrolled: ( event ) => {
			clearTimeout( debouncedTimeoutId );
			state.visible = true;

			const context = getContext();

			let delay = Number( context.delay );

			if ( ! Number.isFinite( delay ) ) {
				delay = DISPLAY_TIMEOUT;
			}

			// Convert from seconds to ms.
			delay = delay * 1000;

			// Setting to zero makes it stay visible once it's shown.
			if ( delay <= 0 ) {
				return;
			}

			debouncedTimeoutId = window.setTimeout( () => {
				state.visible = false;
			}, delay );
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
