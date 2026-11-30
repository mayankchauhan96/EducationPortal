CREATE TABLE technology_resources (
    id BIGSERIAL PRIMARY KEY,
    technology_id BIGINT NOT NULL REFERENCES technologies(id) ON DELETE CASCADE,
    label VARCHAR(120) NOT NULL,
    url VARCHAR(1000) NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0
);

INSERT INTO technology_resources (technology_id, label, url, display_order)
SELECT technology.id, resource.label, resource.url, resource.display_order
FROM (VALUES
    ('block-based-coding-robotics', 'Basic Electronics', 'https://electronics-101-six.vercel.app/', 1),
    ('software-engineering-system-design', 'Explore Systems', 'https://designed-to-scale.vercel.app/', 1),
    ('software-engineering-system-design', 'Learn Networking', 'https://protocol-explorer-alpha.vercel.app/', 2)
) AS resource(technology_slug, label, url, display_order)
JOIN technologies technology ON technology.slug = resource.technology_slug;
