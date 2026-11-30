import SwiftUI

struct SettingsView: View {
    @Bindable var settings: SettingsStore

    @Environment(\.settingsPalette) private var palette
    @State private var selection: Pane = .general
    @FocusState private var focusedPane: Pane?

    private let topInset: CGFloat = 20

    enum Pane: String, Hashable, CaseIterable, Identifiable {
        case general
        case filters
        case about

        var id: String { rawValue }

        var label: LocalizedStringKey {
            switch self {
            case .general: return "settings.pane.general"
            case .filters: return "settings.pane.filters"
            case .about:   return "settings.pane.about"
            }
        }

        var icon: String {
            switch self {
            case .general: return "gearshape"
            case .filters: return "line.3.horizontal.decrease.circle"
            case .about:   return "info.circle"
            }
        }
    }

    var body: some View {
        HStack(spacing: 0) {
            sidebar
            SettingsDivider(vertical: true)

            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text(selection.label)
                        .font(.system(size: 20, weight: .semibold))
                        .frame(minHeight: 32)
                        .accessibilityAddTraits(.isHeader)

                    paneContent
                }
                .frame(maxWidth: 580, alignment: .leading)
                .padding(.horizontal, 24)
                .padding(.top, topInset)
                .padding(.bottom, 24)
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .id(selection)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(palette.pane)
        }
        .foregroundStyle(palette.text)
        .tint(palette.tint)
        .frame(minWidth: 720, minHeight: 480)
    }

    private var sidebar: some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(Pane.allCases) { pane in
                sidebarButton(for: pane)
            }
        }
        .padding(.horizontal, 12)
        .padding(.top, topInset)
        .frame(width: 192)
        .frame(maxHeight: .infinity, alignment: .top)
        .background(palette.sidebar)
        .onMoveCommand { direction in
            guard let focusedPane, let index = Pane.allCases.firstIndex(of: focusedPane) else { return }
            let nextIndex: Int
            switch direction {
            case .up: nextIndex = index - 1
            case .down: nextIndex = index + 1
            default: return
            }
            guard Pane.allCases.indices.contains(nextIndex) else { return }
            let pane = Pane.allCases[nextIndex]
            selection = pane
            self.focusedPane = pane
        }
    }

    private func sidebarButton(for pane: Pane) -> some View {
        let isSelected = selection == pane
        let shape = RoundedRectangle(cornerRadius: 7)

        return Button {
            selection = pane
            if focusedPane != nil {
                focusedPane = pane
            }
        } label: {
            HStack(spacing: 8) {
                Image(systemName: pane.icon)
                    .font(.system(size: 14, weight: .medium))
                    .frame(width: 18)
                    .accessibilityHidden(true)
                Text(pane.label)
                    .font(.system(size: 13, weight: isSelected ? .semibold : .regular))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .frame(maxWidth: .infinity, minHeight: 32, alignment: .leading)
            .foregroundStyle(isSelected ? palette.accent : palette.secondaryText)
            .contentShape(shape)
            .background(isSelected ? palette.accent.opacity(0.12) : .clear, in: shape)
            .settingsHoverFeedback(radius: 7)
        }
        .buttonStyle(.plain)
        .focusable()
        .focused($focusedPane, equals: pane)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }

    @ViewBuilder
    private var paneContent: some View {
        switch selection {
        case .general: GeneralTab(settings: settings)
        case .filters: FiltersTab(settings: settings)
        case .about:   AboutTab()
        }
    }
}

struct SettingsSection<Content: View>: View {
    @Environment(\.settingsPalette) private var palette

    var title: LocalizedStringKey? = nil
    var subtitle: LocalizedStringKey? = nil
    var inset: CGFloat = 12
    @ViewBuilder let content: () -> Content

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            if let title {
                VStack(alignment: .leading, spacing: 3) {
                    Text(title)
                        .font(.headline)
                        .accessibilityAddTraits(.isHeader)
                    if let subtitle {
                        Text(subtitle)
                            .font(.caption)
                            .foregroundStyle(palette.secondaryText)
                    }
                }
            }

            VStack(alignment: .leading, spacing: 8, content: content)
                .padding(inset)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(palette.section, in: RoundedRectangle(cornerRadius: 10))
                .overlay {
                    RoundedRectangle(cornerRadius: 10)
                        .strokeBorder(palette.text.opacity(0.16), lineWidth: 1)
                        .allowsHitTesting(false)
                }
        }
    }
}

struct SettingsDivider: View {
    @Environment(\.settingsPalette) private var palette

    var vertical = false
    @Environment(\.displayScale) private var displayScale

    var body: some View {
        Rectangle()
            .fill(vertical ? palette.text.opacity(0.16) : palette.text.opacity(0.08))
            .frame(width: vertical ? 1 / displayScale : nil, height: vertical ? nil : 1 / displayScale)
            .accessibilityHidden(true)
    }
}

extension EnvironmentValues {
    var settingsPalette: SettingsPalette { SettingsPalette(isDark: colorScheme == .dark) }
}

struct SettingsPalette {
    let isDark: Bool

    var pane: Color { isDark ? Theme.bg1 : Self.lightPane }
    var sidebar: Color { isDark ? Theme.bg2 : Self.lightSidebar }
    var section: Color { isDark ? Theme.surfaceHi : Self.lightSection }
    var text: Color { isDark ? Theme.ink : Self.lightText }
    var secondaryText: Color { isDark ? Theme.inkDim : Self.lightSecondaryText }
    var accent: Color { isDark ? Theme.amber : Self.lightAccent }
    var tint: Color { isDark ? Theme.amberSoft : Self.lightTint }

    private static let lightPane = rgb(0xFAF9F5)
    private static let lightSidebar = rgb(0xF6F4EE)
    private static let lightSection = rgb(0xFCFBF8)
    private static let lightText = rgb(0x272620)
    private static let lightSecondaryText = rgb(0x514E45)
    private static let lightAccent = rgb(0x376612)
    private static let lightTint = rgb(0x477820)

    private static func rgb(_ hex: UInt32) -> Color {
        Color(
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255
        )
    }
}

extension View {
    func settingsHoverFeedback(radius: CGFloat = 4, outset: CGFloat = 0) -> some View {
        modifier(SettingsHoverFeedback(radius: radius, outset: outset))
    }
}

private struct SettingsHoverFeedback: ViewModifier {
    let radius: CGFloat
    let outset: CGFloat

    @Environment(\.isEnabled) private var isEnabled
    @State private var isHovered = false
    @Environment(\.settingsPalette) private var palette

    func body(content: Content) -> some View {
        content
            .onHover { isHovered = $0 }
            .background {
                if isEnabled && isHovered {
                    RoundedRectangle(cornerRadius: radius)
                        .fill(palette.text.opacity(0.13))
                        .padding(-outset)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
            }
    }
}
