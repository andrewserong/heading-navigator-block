/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

import { store } from '@wordpress/interactivity';

const POSITION_THRESHOLD = 5;

let debouncedTimeoutId;

const { state, callbacks } = store( 'heading-navigator-block', {
	state: {
		headings: null,
		visible: false,
	},
	callbacks: {
		initHeadings: () => {
			const headingElements = document.querySelectorAll(
				'.entry-content .wp-block-heading'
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
			}, 3000 );
		},
		updateOrder: ( event ) => {
			console.log( window.scrollY );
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
