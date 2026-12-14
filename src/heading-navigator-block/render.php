<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

if ( ! function_exists( 'heading_navigator_block_inner_attributes' ) ) {
	function heading_navigator_block_inner_attributes( $attributes ) {
		$border_styles = array();

		// Color styles.
		$color_styles         = array();

		$preset_text_color    = array_key_exists( 'textColor', $attributes ) ? "var:preset|color|{$attributes['textColor']}" : null;
		$custom_text_color    = $attributes['style']['color']['text'] ?? null;
		$color_styles['text'] = $preset_text_color ? $preset_text_color : $custom_text_color;

		$preset_background_color    = array_key_exists( 'backgroundColor', $attributes ) ? "var:preset|color|{$attributes['backgroundColor']}" : null;
		$custom_background_color    = $attributes['style']['color']['background'] ?? null;
		$color_styles['background'] = $preset_background_color ? $preset_background_color : $custom_background_color;

		$preset_gradient_color    = array_key_exists( 'gradient', $attributes ) ? "var:preset|gradient|{$attributes['gradient']}" : null;
		$custom_gradient_color    = $attributes['style']['color']['gradient'] ?? null;
		$color_styles['gradient'] = $preset_gradient_color ? $preset_gradient_color : $custom_gradient_color;

		// Border styles.
		$border        = $attributes['style']['border'] ?? array();
		$border_styles = array(
			'radius' => $border['radius'] ?? null,
			'style'  => $border['style'] ?? null,
			'width'  => $border['width'] ?? null,
			'color'  => isset( $attributes['borderColor'] )
					? 'var:preset|color|' . $attributes['borderColor']
					: ( $border['color'] ?? null ),
		);
		foreach ( array( 'top', 'right', 'bottom', 'left' ) as $side ) {
			$border_styles[ $side ] = array(
					'color' => $border[ $side ]['color'] ?? null,
					'style' => $border[ $side ]['style'] ?? null,
					'width' => $border[ $side ]['width'] ?? null,
			);
		}

		// Background and color styles.
		$background_styles = array();

		// Spacing. Only set padding on the inner wrapper, as margin should still apply on the outer wrapper.
		$spacing_styles = array(
			'padding' => $attributes['style']['spacing']['padding'] ?? null,
		);

		$block_styles = array(
			'color'   => $color_styles,
			'border'  => $border_styles,
			'spacing' => $spacing_styles,
		);

		$styles = wp_style_engine_get_styles( $block_styles, array( 'convert_vars_to_classnames' => false ));

		$attributes = array(
			'class' => trim( 'heading-navigator-block__content ' . ( $styles['class'] ?? '' ) ),
			'style' => $styles['css'] ?? '',
		);

		$inner_attributes = '';
		if ( ! empty( $attributes['class'] ) ) {
			$inner_attributes .= ' class="' . esc_attr( $attributes['class'] ) . '"';
		}
		if ( ! empty( $attributes['style'] ) ) {
			$inner_attributes .= ' style="' . esc_attr( $attributes['style'] ) . '"';
		}
		return $inner_attributes;
	}
}

$delay = $attributes['delay'] ?? 3;

if ( ! is_numeric( $delay ) ) {
	$delay = 3;
}

?>

<div
	<?php echo get_block_wrapper_attributes(); ?>
	data-wp-interactive="heading-navigator-block"
	data-wp-context='{ "delay": <?php esc_attr_e( $delay ) ?> }'
	data-wp-on-document--scroll="callbacks.pageScrolled"
	data-wp-on-document--load="callbacks.initHeadings"
>
	<div
		<?php echo heading_navigator_block_inner_attributes( $attributes ); ?>
		data-wp-class--visible="state.visible"
	>
		<button
			class="heading-navigator-block__button"
			aria-label="<?php esc_attr_e( 'Scroll to the previous heading', 'heading-navigator-block' ) ?>"
			data-wp-on--click="actions.scrollUp"
		>
			<?php echo wp_get_icon( 'core/chevron-up', array( 'size' => 24 ) ); ?>
		</button>
		<button
			class="heading-navigator-block__button"
			aria-label="<?php esc_attr_e( 'Scroll to the next heading', 'heading-navigator-block' ) ?>"
			data-wp-on--click="actions.scrollDown"
		>
			<?php echo wp_get_icon( 'core/chevron-down', array( 'size' => 24 ) ); ?>
		</button>
	</div>
</div>
