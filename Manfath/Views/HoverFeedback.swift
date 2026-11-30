import SwiftUI

enum HoverFeedbackStyle {
    case fill, outline
}

extension View {
    /// Adds feedback to the existing control bounds without changing its style or hit area.
    func hoverFeedback(
        _ style: HoverFeedbackStyle = .fill,
        radius: CGFloat = 4,
        outset: CGFloat = 0
    ) -> some View {
        modifier(HoverFeedback(style: style, radius: radius, outset: outset))
    }
}

private struct HoverFeedback: ViewModifier {
    let style: HoverFeedbackStyle
    let radius: CGFloat
    let outset: CGFloat

    private static let fill = Theme.ink.opacity(0.13)
    private static let edge = Theme.ink.opacity(0.38)

    @Environment(\.isEnabled) private var isEnabled
    @State private var isHovered = false

    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius)
        let visible = isEnabled && isHovered

        content
            .onHover { isHovered = $0 }
            .background {
                if visible, style == .fill {
                    shape.fill(Self.fill)
                        .padding(-outset)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
            }
            .overlay {
                if visible, style == .outline {
                    shape.strokeBorder(Self.edge, lineWidth: 1)
                        .padding(-outset)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
            }
    }
}
