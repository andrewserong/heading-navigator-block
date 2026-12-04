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
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
	__experimentalGetSpacingClassesAndStyles as useSpacingProps,
	__experimentalUseColorProps as useColorProps,
} from '@wordpress/block-editor';
import { Icon, chevronUp, chevronDown } from '@wordpress/icons';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes } ) {
	const blockProps = useBlockProps();
	const borderProps = useBorderProps( attributes );
	const spacingProps = useSpacingProps( attributes );
	const colorProps = useColorProps( attributes );

	return (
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
					aria-label={ __( 'Move up', 'heading-navigator-block' ) }
				>
					<Icon icon={ chevronUp } />
				</span>
				<span
					className="heading-navigator-block__button"
					aria-label={ __( 'Move down', 'heading-navigator-block' ) }
				>
					<Icon icon={ chevronDown } />
				</span>
			</div>
		</div>
	);
}
