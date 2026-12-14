import clsx from 'clsx';

/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	InspectorControls,
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
	__experimentalGetSpacingClassesAndStyles as useSpacingProps,
	__experimentalUseColorProps as useColorProps,
} from '@wordpress/block-editor';
import {
	__experimentalNumberControl as NumberControl,
	PanelBody,
} from '@wordpress/components';
import { Icon, chevronUp, chevronDown } from '@wordpress/icons';
import type { Block, BlockEditProps } from '@wordpress/blocks';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

type HeadingNavigatorBlockAttributes = {
	delay?: number;
};

type HeadingNavigatorBlockProps = {
	attributes: HeadingNavigatorBlockAttributes;
	setAttributes: BlockEditProps< HeadingNavigatorBlockAttributes >[ 'setAttributes' ];
};

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( {
	attributes,
	setAttributes,
}: HeadingNavigatorBlockProps ) {
	const { delay } = attributes;

	const blockProps = useBlockProps();
	const borderProps = useBorderProps( attributes );
	const spacingProps = useSpacingProps( attributes );
	const colorProps = useColorProps( attributes );

	const onDelayChange = ( next: string | undefined ) => {
		if ( next === undefined || next === '' ) {
			setAttributes( {
				delay: undefined,
			} );
		}

		const nextDelay = Number( next );
		if ( ! Number.isFinite( nextDelay ) || nextDelay < 0 ) {
			return;
		}

		setAttributes( {
			delay: nextDelay,
		} );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Settings', 'heading-navigator-block' ) }
				>
					<NumberControl
						label={ __( 'Delay', 'heading-navigator-block' ) }
						value={ delay ?? '' }
						min={ 0 }
						max={ 60 }
						step={ 0.1 }
						placeholder="3"
						onChange={ onDelayChange }
						help={ __(
							'How long (in seconds) after scrolling before the controls hide again.',
							'heading-navigator-block'
						) }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div
					className={ clsx(
						'heading-navigator-block__content',
						borderProps.className,
						spacingProps.className,
						colorProps.className
					) }
					style={ {
						...borderProps.style,
						...spacingProps.style,
						...colorProps.style,
					} }
				>
					<span
						className="heading-navigator-block__button"
						aria-label={ __(
							'Move up',
							'heading-navigator-block'
						) }
					>
						<Icon icon={ chevronUp } />
					</span>
					<span
						className="heading-navigator-block__button"
						aria-label={ __(
							'Move down',
							'heading-navigator-block'
						) }
					>
						<Icon icon={ chevronDown } />
					</span>
				</div>
			</div>
		</>
	);
}
