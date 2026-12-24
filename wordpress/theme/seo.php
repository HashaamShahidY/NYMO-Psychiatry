<?php
/**
 * Search settings for the pre-built pages, managed with Yoast SEO.
 *
 * The site's pages are ready-made HTML, so Yoast cannot reach them by itself. Here every page gets a
 * matching entry under Pages in wp-admin, and nymo_seo_html() writes that entry's Yoast title,
 * description, canonical address, sharing tags and structured data into the page as it is sent.
 * Without Yoast (or before setup) the starting values in pages/seo.json are used.
 */

if (!defined('ABSPATH')) {
	exit;
}

/** path => title, description, noindex, name, keyphrase, content (made by scripts/build-wp.mjs) */
function nymo_seo_data() {
	static $data = null;
	if ($data === null) {
		$file = get_template_directory() . '/pages/seo.json';
		$data = is_file($file) ? json_decode((string) file_get_contents($file), true) : array();
		$data = is_array($data) ? $data : array();
	}
	return $data;
}

/** path => ID of the page's entry in wp-admin */
function nymo_seo_pages() {
	$ids = get_option('nymo_seo_pages');
	return is_array($ids) ? array_map('intval', $ids) : array();
}

/** Yoast's settings for a page, or null when Yoast is off or the page has no published entry */
function nymo_seo_yoast($path) {
	static $cache = array();
	if (array_key_exists($path, $cache)) {
		return $cache[$path];
	}
	$cache[$path] = null;
	$ids = nymo_seo_pages();
	if (function_exists('YoastSEO') && isset($ids[$path]) && get_post_status($ids[$path]) === 'publish') {
		try {
			$meta = $path === '/' && (int) get_option('page_on_front') === $ids[$path]
				? YoastSEO()->meta->for_home_page() : YoastSEO()->meta->for_post($ids[$path]);
			$cache[$path] = $meta ? $meta : null;
		} catch (Throwable $e) {
			error_log('NYMO SEO: ' . $e->getMessage()); // the page is still sent, with its starting values
		}
	}
	return $cache[$path];
}

function nymo_seo_title($path) {
	$data  = nymo_seo_data();
	$yoast = nymo_seo_yoast($path);
	$title = $yoast ? trim(html_entity_decode(wp_strip_all_tags((string) $yoast->title), ENT_QUOTES, 'UTF-8')) : '';
	return $title !== '' ? $title : (isset($data[$path]['title']) ? $data[$path]['title'] : 'NYMO Psychiatry');
}

function nymo_seo_image_tags() {
	return '<meta property="og:image" content="' . esc_url(home_url('/og.jpg')) . '"/><meta property="og:image:width" content="1200"/>'
		. '<meta property="og:image:height" content="630"/><meta property="og:image:type" content="image/jpeg"/>';
}

/** Everything a search engine or a shared link reads, except the title */
function nymo_seo_head($path) {
	$yoast = nymo_seo_yoast($path);
	if ($yoast) {
		$html = (string) $yoast->get_head()->html;
		if ($html !== '') {
			$html = preg_replace('~<title>.*?</title>~s', '', $html);
			// Yoast leaves the robots tag to WordPress's own head, which these pages do not use
			if (strpos($html, 'name="robots"') === false) {
				$robots = implode(', ', array_filter((array) $yoast->robots, 'is_string'));
				$html   = ($robots !== '' ? '<meta name="robots" content="' . esc_attr($robots) . '"/>' . "\n" : '') . $html;
			}
			return strpos($html, 'property="og:image"') === false ? $html . nymo_seo_image_tags() : $html;
		}
	}
	$data = nymo_seo_data();
	if (!isset($data[$path])) {
		return '';
	}
	$d   = $data[$path];
	$url = esc_url(home_url($path));
	return '<meta name="description" content="' . esc_attr($d['description']) . '"/>'
		. (empty($d['noindex']) ? '<link rel="canonical" href="' . $url . '"/>' : '<meta name="robots" content="noindex, nofollow"/>')
		. '<meta property="og:type" content="website"/><meta property="og:locale" content="en_GB"/><meta property="og:site_name" content="NYMO Psychiatry"/>'
		. '<meta property="og:title" content="' . esc_attr($d['title']) . '"/><meta property="og:description" content="' . esc_attr($d['description']) . '"/>'
		. '<meta property="og:url" content="' . $url . '"/><meta name="twitter:card" content="summary_large_image"/>' . nymo_seo_image_tags();
}

/** Text as it sits inside a JSON string */
function nymo_seo_json($text) {
	return substr((string) wp_json_encode($text, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), 1, -1);
}

/** A title in the page data, where a "$" at the start has a meaning and is written twice */
function nymo_seo_data_title($path) {
	$title = nymo_seo_title($path);
	return nymo_seo_json(strpos($title, '$') === 0 ? '$' . $title : $title);
}

const NYMO_TITLE_MARK = '~%NYMO_TITLE:([a-z0-9/\-]*)%~';

/** Page data fetched when moving between pages: only the title is in it */
function nymo_seo_txt($text) {
	return preg_replace_callback(NYMO_TITLE_MARK, function ($m) {
		return nymo_seo_data_title($m[1]);
	}, $text);
}

/** Writes the search tags into a page */
function nymo_seo_html($html) {
	if (!preg_match('~<title>%NYMO_TITLE:([a-z0-9/\-]*)%</title>~', $html, $m)) {
		return $html; // the 404 page has its own
	}
	$path = $m[1];
	if (nymo_seo_yoast($path)) {
		// Yoast describes the company, the website and the breadcrumb: keep only what it does not have
		$html = preg_replace_callback('~(<script type="application/ld\+json">)(.*?)(</script>)~s', function ($s) {
			$ld = json_decode($s[2], true);
			if (!isset($ld['@graph'])) {
				return $s[0];
			}
			$ld['@graph'] = array_values(array_filter($ld['@graph'], function ($g) {
				return !in_array($g['@type'], array('Organization', 'WebSite', 'BreadcrumbList'), true);
			}));
			foreach ($ld['@graph'] as &$g) {
				if (isset($g['publisher'])) {
					$g['publisher'] = array('@id' => home_url('/#organization'));
				}
			}
			unset($g);
			return $s[1] . wp_json_encode($ld, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . $s[3];
		}, $html);
	}
	$title = nymo_seo_title($path);
	$html  = str_replace($m[0], '<title>' . esc_html($title) . '</title>', $html);
	// Last in the head, with no comments or spaces between tags: anything else there makes the site's
	// scripts (React) rebuild the head in the browser, which would drop these tags again
	$head = preg_replace(array('~<!--.*?-->~s', '~>\s+<~'), array('', '><'), trim(nymo_seo_head($path)));
	$end  = strpos($html, '</head>');
	$html = substr($html, 0, $end) . trim($head) . substr($html, $end);
	// The same title again in the page data, which is JSON inside a script string
	return preg_replace_callback(NYMO_TITLE_MARK, function ($t) {
		return nymo_seo_json(nymo_seo_data_title($t[1]));
	}, $html);
}

/* ---------------------------------------------------------------- Yoast: only real pages */

// An entry's address is the page it stands for, whatever its slug
add_filter('page_link', function ($link, $id, $sample = false) {
	if ($sample) {
		return $link; // the editor's own preview, where Yoast reads the slug
	}
	$path = array_search((int) $id, nymo_seo_pages(), true);
	return $path === false ? $link : home_url($path);
}, 10, 3);

// The sitemap lists the site's own pages: blog posts, archives and other entries are not shown on this site
add_filter('wpseo_sitemap_exclude_post_type', function ($no, $type) {
	return $type !== 'page' ? true : $no;
}, 10, 2);
add_filter('wpseo_sitemap_exclude_taxonomy', '__return_true');
add_filter('wpseo_sitemap_exclude_author', '__return_empty_array');
add_filter('wpseo_exclude_from_sitemap_by_post_ids', function ($ids) {
	$other = get_posts(array('post_type' => 'page', 'post_status' => 'publish', 'numberposts' => -1, 'fields' => 'ids', 'exclude' => array_values(nymo_seo_pages())));
	return array_merge((array) $ids, $other);
});

// There is no search page to offer, and the site is in British English whatever wp-admin is set to
add_filter('disable_wpseo_json_ld_search', '__return_true');
add_filter('wpseo_og_locale', function () {
	return 'en_GB';
});
add_filter('wpseo_schema_piece_language', function () {
	return 'en-GB';
});

add_filter('wpseo_schema_organization', function ($org) {
	if (is_array($org)) {
		$org['telephone'] = '+44 330 088 7169';
		$org['brand']     = array('@type' => 'Brand', 'name' => 'NYMO Psychiatry');
	}
	return $org;
});

/** Yoast's sitemap address, or '' to use the theme's own sitemap.xml */
function nymo_seo_sitemap() {
	return function_exists('YoastSEO') && nymo_seo_pages() && class_exists('WPSEO_Options') && WPSEO_Options::get('enable_xml_sitemap')
		? home_url('/sitemap_index.xml') : '';
}

/* ---------------------------------------------------------------- one-off setup */

/** Puts a theme picture in the media library (once) and returns its ID */
function nymo_seo_picture($file, $title) {
	$key = 'nymo_seo_pic_' . sanitize_key($file);
	$id  = (int) get_option($key);
	if ($id && get_post($id)) {
		return $id;
	}
	$up = wp_upload_bits('nymo-' . $file, null, (string) file_get_contents(get_template_directory() . '/' . $file));
	if (!empty($up['error'])) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$id = wp_insert_attachment(array('post_title' => $title, 'post_mime_type' => $up['type'], 'post_status' => 'inherit'), $up['file']);
	if (!$id || is_wp_error($id)) {
		return 0;
	}
	wp_update_attachment_metadata($id, wp_generate_attachment_metadata($id, $up['file']));
	update_post_meta($id, '_wp_attachment_image_alt', $title);
	update_option($key, $id, false);
	return $id;
}

/** Changes when a new version of the theme brings new wording */
function nymo_seo_version() {
	return md5((string) wp_json_encode(nymo_seo_data()));
}

/**
 * Makes the page entries and fills in Yoast. Run again after a theme update, it refreshes the text
 * copies and any search setting still as the theme left it; settings changed by hand are kept.
 */
function nymo_seo_setup() {
	$ids   = nymo_seo_pages();
	$first = !$ids;
	$last  = get_option('nymo_seo_filled'); // what the theme wrote last time
	$last  = is_array($last) ? $last : array();
	foreach (nymo_seo_data() as $path => $d) {
		if (!isset($ids[$path]) || !get_post($ids[$path])) {
			$id = wp_insert_post(wp_slash(array(
				'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $d['name'], 'post_name' => $path === '/' ? 'home' : trim($path, '/'),
				'post_content' => $d['content'], 'comment_status' => 'closed', 'ping_status' => 'closed',
			)), true);
			if (is_wp_error($id)) {
				return $id;
			}
			$ids[$path] = $id;
			update_option('nymo_seo_pages', $ids); // saved as we go, so a stopped run can carry on
			$last[$path] = array();
		}
		$post = get_post($ids[$path]);
		// Never edited since it was made: everything in it is still the theme's
		$ours = !isset($last[$path]) && $post->post_modified_gmt === $post->post_date_gmt;
		$fields = array('title' => $d['title'], 'metadesc' => $d['description'], 'focuskw' => $d['keyphrase'], 'meta-robots-noindex' => empty($d['noindex']) ? '' : '1');
		foreach ($fields as $k => $v) {
			$now  = (string) get_post_meta($ids[$path], '_yoast_wpseo_' . $k, true);
			$then = isset($last[$path][$k]) ? $last[$path][$k] : ($ours ? $now : '');
			if ($v !== '' && $v !== $now && $now === $then) {
				update_post_meta($ids[$path], '_yoast_wpseo_' . $k, wp_slash($v));
				$now = $v;
			}
			$last[$path][$k] = $now === $v ? $v : $then;
		}
		// Saved last, so Yoast reads the new settings with it
		$r = wp_update_post(wp_slash(array('ID' => $ids[$path], 'post_title' => $d['name'], 'post_content' => $d['content'])), true);
		if (is_wp_error($r)) {
			return $r;
		}
		update_option('nymo_seo_filled', $last, false);
	}
	if ($first && isset($ids['/'])) {
		update_option('page_on_front', $ids['/']);
		update_option('show_on_front', 'page');
		if (in_array(get_option('blogname'), array('My Site', 'My WordPress Website', ''), true)) {
			update_option('blogname', 'NYMO Psychiatry');
		}
		if (in_array(get_option('blogdescription'), array('', 'Just another WordPress site'), true)) {
			update_option('blogdescription', 'Practice management and clinical software for psychiatry');
		}
		$logo = nymo_seo_picture('apple-icon.png', 'NYMO logo');
		$og   = nymo_seo_picture('og.jpg', 'NYMO Psychiatry: practice management and clinical software for psychiatry');
		$set  = array(
			'website_name' => 'NYMO Psychiatry', 'company_or_person' => 'company', 'company_name' => 'Nymo Health Ltd', 'company_alternate_name' => 'NYMO',
			'separator' => 'sc-pipe', 'disable-author' => true, 'disable-date' => true, 'disable-attachment' => true,
		);
		if ($logo) {
			$set += array('company_logo' => wp_get_attachment_url($logo), 'company_logo_id' => $logo);
		}
		if ($og) {
			$set += array('og_default_image' => wp_get_attachment_url($og), 'og_default_image_id' => $og);
		}
		foreach ($set as $k => $v) {
			WPSEO_Options::set($k, $v);
		}
	}
	update_option('nymo_seo_version', nymo_seo_version(), false);
	flush_rewrite_rules();
	return true;
}

add_action('admin_post_nymo_seo_setup', function () {
	check_admin_referer('nymo_seo_setup');
	if (!current_user_can('manage_options') || !class_exists('WPSEO_Options')) {
		wp_die('You cannot do this, or Yoast SEO is not active.');
	}
	$r = nymo_seo_setup();
	wp_safe_redirect(admin_url('edit.php?post_type=page&nymo_seo=' . (is_wp_error($r) ? 'failed' : 'done')));
	exit;
});

add_action('admin_notices', function () {
	if (!current_user_can('manage_options')) {
		return;
	}
	$done = isset($_GET['nymo_seo']) ? sanitize_key($_GET['nymo_seo']) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	if ($done === 'done') {
		echo '<div class="notice notice-success"><p><b>NYMO Psychiatry:</b> Yoast SEO now controls the search settings of every page. Edit a page below to change them.</p></div>';
	} elseif ($done === 'failed') {
		echo '<div class="notice notice-error"><p><b>NYMO Psychiatry:</b> the pages could not all be made. Please try again.</p></div>';
	}
	if (class_exists('WPSEO_Options') && nymo_seo_data() && get_option('nymo_seo_version') !== nymo_seo_version()) {
		$new = !nymo_seo_pages();
		echo '<div class="notice notice-info"><p><b>NYMO Psychiatry:</b> ' . ($new ? 'connect the site&rsquo;s pages to Yoast SEO, with titles, descriptions and keyphrases filled in.' : 'this theme version brings new search wording. Anything you changed in Yoast yourself is kept.') . '</p><p><a class="button button-primary" id="nymo-seo-setup" href="'
			. esc_url(wp_nonce_url(admin_url('admin-post.php?action=nymo_seo_setup'), 'nymo_seo_setup')) . '">' . ($new ? 'Set up Yoast for this site' : 'Update the search wording') . '</a></p></div>';
	}
});

// These entries hold search settings: use the simple editor, and say what it does and does not change
add_filter('use_block_editor_for_post', function ($use, $post) {
	return $post && in_array((int) $post->ID, nymo_seo_pages(), true) ? false : $use;
}, 10, 2);
add_action('edit_form_after_title', function ($post) {
	if (in_array((int) $post->ID, nymo_seo_pages(), true)) {
		echo '<div class="notice notice-info inline"><p>Use the <b>Yoast SEO</b> box below to change this page&rsquo;s Google title, description and keyphrase. The text here is a copy so Yoast can check it: changing it does not change the website.</p></div>';
	}
});
