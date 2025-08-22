import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { Fragment, useEffect } from '@wordpress/element';
import { ColorPalette, PanelBody, TextControl } from '@wordpress/components';
import './editor.scss';

const {fragment} = wp.element;

export default function Edit({attributes, setAttributes}) {
	
	const {text} = attributes;

	console.log(text);
	return (
		<Fragment>
			<InspectorControls>
				<PanelBody title={__('Settings', 'gutenberg-blocks')} initialOpen={true}>
					<TextControl
						label={__('Text', 'gutenberg-blocks')}
						value={text}
						onChange={(value) => setAttributes({text: value})}
					/>
				</PanelBody>	
				<PanelBody title={__('Body Background Color', 'gutenberg-blocks')} initialOpen={false}>
					sadfasdfasdfasd
				</PanelBody>	
			</InspectorControls>
			<div {...useBlockProps()}>
				<h2>{text}</h2>
			</div>
		</Fragment>
	);
}
