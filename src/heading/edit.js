import { __ } from '@wordpress/i18n';
import { BlockControls, InspectorControls, RichText, useBlockProps } from '@wordpress/block-editor';
import { Fragment, useEffect } from '@wordpress/element';
import { ColorPalette, PanelBody, RangeControl, SelectControl, TabPanel, TextControl, ToggleControl, ToolbarDropdownMenu } from '@wordpress/components';
import './editor.scss';

const {fragment} = wp.element;

export default function Edit({attributes, setAttributes}) {
	
	const {text, content, fontSize, showBorder, headingLevel = 3} = attributes;
	const Tagname = `h${headingLevel}`;

	const tabs = [
		{name: 'basic', title: __('Basic', 'gutenberg-blocks')},
		{name: 'style', title: __('Style', 'gutenberg-blocks')},
		{name: 'settings', title: __('Settings', 'gutenberg-blocks')}
	];

	return (
		<Fragment>
			<BlockControls group='block'>
				<ToolbarDropdownMenu 
					icon="heading"
					label={__('Heading Level', 'gutenberg-blocks')}
					constrols={[1,2,3,4,5,6].map((lvl) => ({
						title: `H${lvl}`,
						isActive: headingLevel === lvl,
						onclick: () => setAttributes({headingLevel: lvl})
					}))}
				/>
			</BlockControls>
			<InspectorControls>
				<TabPanel
					className='tab-panel'
					activeClass='is-active'
					tabs={tabs}
				>

					{(tab) => {
						if(tab.name === 'basic') {
							return (
								<PanelBody title={__('Set Title', 'gutenberg-blocks')} initialOpen={true}>
									<TextControl 
										label={__('Title', 'gutenberg-blocks')}
										value={content || ''}
										onChange={(value) => setAttributes({content: value})}
										placeholder='write something'
									/>
									<SelectControl 
										label={__('Heading Level', 'gutenberg-blocks')}
										value={ String(headingLevel) }
										onChange={(value) => setAttributes({headingLevel: parseInt(value, 10)})}
										options={[1,2,3,4,5,6].map((lvl) => ({label: `H${lvl}`, value: String(lvl)}))}
									/>
								</PanelBody>
							);
						}
						if(tab.name === 'style') {
							return (
								<PanelBody title={__('Typographgy', 'gutenberg-blocks')} initialOpen={true}> 
									<RangeControl 
										label={__('Font Size (px)', 'gutenberg-blocks')}
										min={1}
										max={200}
										value={fontSize}
										onChange={(value) => setAttributes({fontSize: value})}									/>
								</PanelBody>
							);
						}

						if(tab.name === 'settings') {
							return(
								<PanelBody title={__('Responsive Control', 'gutenberg-blocks')} initialOpen={false}>
									<ToggleControl 
										label={__('Show Border', 'gutenberg-blocks')}
										checked={showBorder}
										onChange={(value) => setAttributes({showBorder: value})}
									/>
								</PanelBody>
							);	
						}
					}
					
					}

				</TabPanel>
				
			</InspectorControls>

			<div {...useBlockProps()}>
				<RichText 
					tagName={Tagname}
					className='.heading-content'
					value={content}
					onChange={(value) => setAttributes({content: value})}
					placeholder='write something'
					allowedFormats={[
						'core/bold',
						'core/italic',
						'core/underline',
						'core/link',
						'core/strikethrough',
						'core/code'
					]}
					style={{
						fontSize : fontSize ? `${fontSize}px` : undefined
					}}
				/>
			</div>
		</Fragment>
	);
}
